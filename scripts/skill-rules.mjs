// Skill frontmatter rules shared by check-skills.mjs and its tests. The value sets
// come from schema/skill-metadata.v1.json so the contract has one source.

import { readFileSync } from "node:fs";

export const SCHEMA = JSON.parse(
  readFileSync(new URL("../schema/skill-metadata.v1.json", import.meta.url), "utf8"),
);
const META = SCHEMA.properties.metadata;
const RULES = SCHEMA["x-tier-rules"];

export const HANGUL_RE = /[가-힣]/u;
export const EMOJI_RE = /(?![©®™↔])\p{Extended_Pictographic}/u;
export const CATALOG_I18N_FILE_RE = /^catalog\.([a-z]{2})\.md$/u;

function decodeScalar(raw) {
  const value = raw.trim();
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === "string") return parsed.trim();
    } catch {
      // fall back to simple quote stripping when not JSON-escaped
    }
  }
  return unwrapQuoted(value).trim();
}

function splitInlineList(inner) {
  const items = [];
  let current = "";
  let quote = null;
  let escape = false;
  for (const ch of inner) {
    if (escape) {
      current += ch;
      escape = false;
      continue;
    }
    if (ch === "\\" && quote === '"') {
      current += ch;
      escape = true;
      continue;
    }
    if (quote) {
      if (ch === quote) quote = null;
      current += ch;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === ",") {
      const trimmed = current.trim();
      if (trimmed) items.push(trimmed);
      current = "";
      continue;
    }
    current += ch;
  }
  const tail = current.trim();
  if (tail) items.push(tail);
  return items;
}

function unwrapQuoted(token) {
  if (token.length >= 2 && ((token.startsWith('"') && token.endsWith('"')) || (token.startsWith("'") && token.endsWith("'")))) {
    return token.slice(1, -1);
  }
  return token;
}

function scalar(raw) {
  const value = raw.trim();
  if (value.startsWith("[") && value.endsWith("]")) {
    return splitInlineList(value.slice(1, -1))
      .map(unwrapQuoted)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return unwrapQuoted(value);
}

// The YAML subset skills use: top-level scalars, a metadata map, and one nested
// map under it (requires). Anything deeper is reported rather than half-read.
export function parseFrontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return null;
  const out = { metadata: undefined, unreadable: [] };
  let map = null;
  let nested = null;
  for (const line of text.slice(3, end).split("\n")) {
    if (line.trim() === "" || line.trim().startsWith("#")) continue;
    const top = /^([A-Za-z][\w-]*):\s*(.*)$/u.exec(line);
    if (top) {
      map = null;
      nested = null;
      if (top[1] === "metadata" && top[2].trim() === "") {
        out.metadata = {};
        map = out.metadata;
      } else {
        out[top[1]] = scalar(top[2]);
      }
      continue;
    }
    const second = /^ {2}([A-Za-z][\w.-]*):\s*(.*)$/u.exec(line);
    if (second && map) {
      nested = null;
      if (second[2].trim() === "") {
        map[second[1]] = {};
        nested = map[second[1]];
      } else {
        map[second[1]] = scalar(second[2]);
      }
      continue;
    }
    const third = /^ {4}([A-Za-z][\w.-]*):\s*(.*)$/u.exec(line);
    if (third && nested) {
      nested[third[1]] = scalar(third[2]);
      continue;
    }
    out.unreadable.push(line.trim());
  }
  return out;
}

const list = (value) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);

/**
 * Findings for one skill.
 * @param {{ tier: string, dirName: string, front: any, body: string, hasScripts: boolean,
 *   localeFiles: string[] }} skill
 */
export function skillFindings({ tier, dirName, front, body, hasScripts, localeFiles }) {
  const found = [];
  const add = (message) => found.push(message);
  if (front.name !== dirName) add(`name must equal the directory name ${dirName}`);
  const description = typeof front.description === "string" ? front.description : "";
  if (description.length < 40) add("description missing or shorter than 40 characters");
  if (RULES.descriptionAsciiOnly.includes(tier) && /[^\x20-\x7E]/u.test(description)) {
    add("description must be plain English ASCII");
  }
  const needsTrigger = RULES.descriptionTriggerRequired.includes(tier);
  if (needsTrigger && !/\bUse (?:when|whenever|before|after|for)\b/u.test(description)) {
    add('description should say when to use it ("Use when ...")');
  }
  for (const line of front.unreadable) add(`frontmatter line not understood: ${line}`);
  const m = front.metadata;
  if (m === undefined) {
    add("metadata block missing");
    return found;
  }
  for (const key of META.required) if (m[key] === undefined) add(`metadata.${key} missing`);
  for (const key of Object.keys(m)) {
    if (!(key in META.properties)) add(`metadata.${key} is not in schema v1`);
  }
  const enumOf = (key) => META.properties[key].enum;
  for (const key of ["tier", "level", "install", "approval"]) {
    if (m[key] !== undefined && !enumOf(key).includes(m[key])) {
      add(`metadata.${key} ${m[key]} is not one of ${enumOf(key).join(", ")}`);
    }
  }
  if (m.tier !== undefined && m.tier !== tier) add(`metadata.tier ${m.tier} in a ${tier} marketplace`);
  if (m.domain !== undefined && !new RegExp(META.properties.domain.pattern, "u").test(m.domain)) {
    add("metadata.domain must be kebab-case");
  }
  if (m.version !== undefined && !new RegExp(META.properties.version.pattern, "u").test(String(m.version))) {
    add("metadata.version must be MAJOR.MINOR.PATCH, for example 1.0.0");
  }
  if (m.level !== undefined && !RULES.levels[tier].includes(m.level)) {
    add(`metadata.level ${m.level} does not belong in the ${tier} tier (${RULES.levels[tier].join(", ")})`);
  }
  if (RULES.keywordsAsciiOnly.includes(tier) && list(m.keywords).some((k) => /[^\x20-\x7E]/u.test(k))) {
    add(`metadata.keywords must be English in the ${tier} tier`);
  }
  const englishSurface = RULES.englishSurfaceOnly?.includes(tier);
  if (englishSurface && HANGUL_RE.test(body)) {
    add(`SKILL.md body must be English in the ${tier} tier (place Korean examples in references/*.ko.md)`);
  }
  if (englishSurface && EMOJI_RE.test(body)) {
    add(`SKILL.md body must not contain emoji in the ${tier} tier`);
  }
  if (m.requires !== undefined) {
    if (typeof m.requires !== "object" || Array.isArray(m.requires)) add("metadata.requires must be a map");
    else {
      for (const key of Object.keys(m.requires)) {
        if (!(key in META.properties.requires.properties)) add(`metadata.requires.${key} is not in schema v1`);
      }
    }
  }
  const license = RULES.outputLicenseRequired[tier];
  const isAsset = typeof m.domain === "string" && m.domain.startsWith("asset");
  if (m["output-license"] === undefined && (license === "always" || (license === "asset-domains" && isAsset))) {
    add("metadata.output-license missing");
  }
  const approval = RULES.approvalRequired[tier];
  if (m.approval === undefined && (approval === "always" || (approval === "with-scripts" && hasScripts))) {
    add("metadata.approval missing");
  }
  if (RULES.pairMayName[tier].length === 0 && m.pair !== undefined) {
    add(`metadata.pair is not allowed in the ${tier} tier`);
  }
  if (m["verified-runtimes"] !== undefined) {
    const runtimes = list(m["verified-runtimes"]);
    const allowed = META.properties["verified-runtimes"].items.enum;
    for (const r of runtimes) {
      if (!allowed.includes(r)) add(`metadata.verified-runtimes ${r} is not one of ${allowed.join(", ")}`);
    }
    if (new Set(runtimes).size !== runtimes.length) add("metadata.verified-runtimes lists a runtime twice");
  }
  const serverTools = RULES.serverTools[tier];
  if (serverTools === "forbidden" && m["server-tools"] !== undefined) {
    add(`metadata.server-tools is not allowed in the ${tier} tier`);
  }
  if (serverTools === "required") {
    const tools = list(m["server-tools"]);
    if (tools.length === 0) add("metadata.server-tools missing");
    const allowed = META.properties["server-tools"].items.enum;
    for (const t of tools) if (!allowed.includes(t)) add(`metadata.server-tools ${t} is not a job_* tool`);
    const estimate = body.indexOf("job_estimate");
    const submit = body.indexOf("job_submit");
    if (submit !== -1 && (estimate === -1 || estimate > submit)) {
      add("job_estimate must come before job_submit in the body");
    }
  }
  if (m.install === "default" && RULES.installDefault[tier] === 0) {
    add(`metadata.install default is not allowed in the ${tier} tier`);
  }
  const declared = [...list(m.locales)].sort().join(",");
  const present = [...new Set(localeFiles)].sort().join(",");
  if (declared !== present) add(`metadata.locales [${declared}] does not match references/*.<locale>.md [${present}]`);
  if (m["summary-i18n"] !== undefined) {
    if (typeof m["summary-i18n"] !== "object" || m["summary-i18n"] === null || Array.isArray(m["summary-i18n"])) {
      add("metadata.summary-i18n must be a map");
    } else {
      for (const [locale, text] of Object.entries(m["summary-i18n"])) {
        if (!/^[a-z]{2}$/u.test(locale)) add(`metadata.summary-i18n.${locale} key must be a 2-letter locale code`);
        if (typeof text !== "string" || text.trim().length < 10 || text.trim().length > 240) {
          add(`metadata.summary-i18n.${locale} must be a 10-240 character string`);
        } else if (englishSurface && (HANGUL_RE.test(text) || EMOJI_RE.test(text))) {
          add(`metadata.summary-i18n.${locale} must not contain Korean or emoji in the ${tier} tier`);
        }
      }
    }
  }
  if (m["sample-prompts"] !== undefined) {
    if (typeof m["sample-prompts"] !== "object" || m["sample-prompts"] === null || Array.isArray(m["sample-prompts"])) {
      add("metadata.sample-prompts must be a map");
    } else {
      for (const [locale, prompts] of Object.entries(m["sample-prompts"])) {
        if (!/^[a-z]{2}$/u.test(locale)) add(`metadata.sample-prompts.${locale} key must be a 2-letter locale code`);
        const entries = Array.isArray(prompts) ? prompts : [prompts];
        if (entries.length < 1 || entries.length > 4) {
          add(`metadata.sample-prompts.${locale} must list 1-4 prompts`);
        }
        for (const prompt of entries) {
          if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.trim().length > 180) {
            add(`metadata.sample-prompts.${locale} entries must be 8-180 characters`);
          } else if (englishSurface && (HANGUL_RE.test(prompt) || EMOJI_RE.test(prompt))) {
            add(`metadata.sample-prompts.${locale} entries must not contain Korean or emoji in the ${tier} tier`);
          }
        }
      }
    }
  }
  if (m.tags !== undefined) {
    const tags = list(m.tags);
    if (tags.length > 8) add("metadata.tags allows at most 8 entries");
    if (new Set(tags).size !== tags.length) add("metadata.tags lists a tag twice");
    for (const tag of tags) {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/u.test(tag)) add(`metadata.tags ${tag} must be kebab-case`);
    }
  }
  return found;
}

/**
 * References that point up the tiers: a pair or a body mention of a skill that
 * only exists in a higher tier, and a pair that names nothing.
 * @param {{ tier: string, name: string, front: any, body: string }} skill
 * @param {Map<string, string>} catalog skill name -> tier, across every catalog given
 */
export function referenceFindings({ tier, name, front, body }, catalog) {
  const found = [];
  const rank = RULES.rank;
  const allowed = RULES.pairMayName[tier];
  for (const target of list(front.metadata?.pair)) {
    const targetTier = catalog.get(target);
    if (targetTier === undefined) found.push(`metadata.pair ${target} is not in any catalog given`);
    else if (!allowed.includes(targetTier)) found.push(`metadata.pair ${target} is a ${targetTier} skill`);
  }
  const description = typeof front.description === "string" ? front.description : "";
  for (const [other, otherTier] of catalog) {
    if (other === name || rank[otherTier] <= rank[tier]) continue;
    const pattern = new RegExp(`(^|[^a-z0-9-])${other}([^a-z0-9-]|$)`, "u");
    if (pattern.test(body)) found.push(`body names ${other}, a ${otherTier} skill, from the ${tier} tier`);
    if (pattern.test(description)) found.push(`description names ${other}, a ${otherTier} skill, from the ${tier} tier`);
  }
  return found;
}

/** @param {{ install?: string }[]} metadatas @param {string} tier */
export function installDefaultFindings(metadatas, tier) {
  const count = metadatas.filter((m) => m?.install === "default").length;
  const cap = RULES.installDefault[tier];
  return count > cap && cap > 0 ? [`${count} skills use install default; the ${tier} tier allows ${cap}`] : [];
}

const TIER_SUFFIX = { free: "-plus", paid: "-pro", internal: "-internal" };
const RESERVED_SUFFIXES = Object.values(TIER_SUFFIX);

/** Plugin directories that hold skills but are named by no marketplace entry. */
export function unregisteredFindings(skillPluginDirs, registeredDirs) {
  const known = new Set(registeredDirs);
  return skillPluginDirs
    .filter((d) => !known.has(d))
    .map((d) => `plugin directory ${d} has skills but no marketplace.json entry; register it or remove it`);
}

/** Tracked paths under plugins/<name>/evals/results/, which hold host-specific run output. */
export function trackedResultsFindings(trackedFiles) {
  return trackedFiles
    .filter((f) => /^plugins\/[^/]+\/evals\/results\//u.test(f))
    .map((f) => `${f} is tracked by git; eval results stay local and are gitignored`);
}

/** Tier plugins enforce a reserved suffix per tier (open bare, free -plus, paid -pro, internal -internal). */
export function pluginNamingFindings(tier, names) {
  const required = TIER_SUFFIX[tier];
  if (required) {
    return names
      .filter((n) => !n.endsWith(required))
      .map((n) => `plugin ${n} must end in ${required} in the ${tier} tier`);
  }
  if (tier === "open") {
    const found = [];
    for (const n of names) {
      const hit = RESERVED_SUFFIXES.find((suffix) => n.endsWith(suffix));
      if (hit) found.push(`plugin ${n} must not end in ${hit} in the open tier`);
    }
    return found;
  }
  return [];
}

/** @param {string[]} names @param {Map<string, string[]>} others tier -> plugin names of every other catalog */
export function duplicatePluginFindings(names, others) {
  const found = [];
  for (const name of names) {
    for (const [otherTier, otherNames] of others) {
      if (otherNames.includes(name)) found.push(`plugin ${name} also exists in the ${otherTier} tier`);
    }
  }
  return found;
}

/** The description sources of one plugin must say the same thing. */
export function descriptionDriftFindings({ name, entry, plugin, gemini }) {
  const sources = { "marketplace.json": entry, "plugin.json": plugin, "gemini-extension.json": gemini };
  const present = Object.entries(sources).filter(([, v]) => v !== undefined);
  if (new Set(present.map(([, v]) => v)).size <= 1) return [];
  return [`plugin ${name} descriptions differ: ${present.map(([k, v]) => `${k} "${v.slice(0, 60)}"`).join(" | ")}`];
}

/**
 * Checks whether moving `skill` from `fromTier` to `toTier` satisfies the target tier's rules.
 * @param {{ fromTier: string, toTier: string, skill: { dirName: string, front: any, body: string, hasScripts: boolean, localeFiles: string[] }, catalog: Map<string, string> }} opts
 */
export function promotionFindings({ fromTier, toTier, skill, catalog }) {
  const tiers = new Set(META.properties.tier.enum);
  if (!tiers.has(fromTier)) return [`unknown source tier ${fromTier}`];
  if (!tiers.has(toTier)) return [`unknown target tier ${toTier}`];
  if (fromTier === toTier) return [`fromTier and toTier must differ (${toTier})`];
  if (!skill.front) return ["frontmatter missing"];
  const nextFront = {
    ...skill.front,
    metadata: skill.front.metadata ? { ...skill.front.metadata, tier: toTier } : undefined,
  };
  const found = [
    ...skillFindings({
      tier: toTier,
      dirName: skill.dirName,
      front: nextFront,
      body: skill.body,
      hasScripts: skill.hasScripts,
      localeFiles: skill.localeFiles,
    }),
    ...referenceFindings({ tier: toTier, name: skill.dirName, front: nextFront, body: skill.body }, catalog),
  ];
  if (toTier === "open") {
    const text = `${skill.front.description ?? ""}\n${skill.body}`;
    found.push(...gatedNameFindings(text, catalog, new Set([skill.dirName])));
  }
  return found;
}

/**
 * Skills that exist only outside the open tier, named anywhere in an open-tier file.
 * @param {string} text @param {Map<string, string>} catalog skill name -> tier @param {Set<string>} ownNames
 */
export function gatedNameFindings(text, catalog, ownNames) {
  const found = [];
  for (const [other, otherTier] of catalog) {
    if (otherTier === "open" || ownNames.has(other)) continue;
    if (new RegExp(`(^|[^a-z0-9-])${other}([^a-z0-9-]|$)`, "u").test(text)) {
      found.push(`names ${other}, a ${otherTier} skill, from the open tier`);
    }
  }
  return found;
}

function parseCatalogFrontmatter(text) {
  if (!text.startsWith("---")) return null;
  const end = text.indexOf("\n---", 3);
  if (end === -1) return null;
  const out = {};
  let listKey = null;
  for (const line of text.slice(3, end).split("\n")) {
    const trimmed = line.trim();
    if (trimmed === "" || trimmed.startsWith("#")) continue;
    const item = /^\s+-\s+(.+)$/u.exec(line);
    if (item && listKey) {
      const val = decodeScalar(item[1]);
      if (val) out[listKey].push(val);
      continue;
    }
    listKey = null;
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/u.exec(line);
    if (!kv) continue;
    const key = kv[1];
    const rest = kv[2].trim();
    if (key === "sample-prompts") {
      if (rest.startsWith("[") && rest.endsWith("]")) {
        out[key] = splitInlineList(rest.slice(1, -1)).map(decodeScalar).filter(Boolean);
      } else {
        out[key] = [];
        if (!rest) listKey = key;
      }
      continue;
    }
    if (rest) out[key] = decodeScalar(rest);
  }
  return out;
}

/**
 * Validates one `references/catalog.<locale>.md` metadata file.
 * @param {{ tier: string, dirName: string, locale: string, raw: string }} entry
 */
export function catalogI18nFindings({ tier, dirName, locale, raw }) {
  const found = [];
  if (!RULES.catalogI18nTiers?.includes(tier)) return found;
  if (!/^[a-z]{2}$/u.test(locale)) found.push(`catalog.${locale}.md: locale must be 2 letters`);
  if (EMOJI_RE.test(raw)) found.push(`catalog.${locale}.md: contains disallowed emoji in ${tier} tier`);
  if (locale !== "ko" && HANGUL_RE.test(raw)) {
    found.push(`catalog.${locale}.md: contains Korean text outside .ko.md in ${tier} tier`);
  }
  const fm = parseCatalogFrontmatter(raw);
  if (!fm) {
    found.push(`catalog.${locale}.md (${dirName}): missing YAML frontmatter`);
    return found;
  }
  const summary = typeof fm.summary === "string" ? fm.summary : "";
  if (summary.length < 10 || summary.length > 240) {
    found.push(`catalog.${locale}.md: summary must be 10-240 characters`);
  }
  if (locale === "ko" && summary && !HANGUL_RE.test(summary)) {
    found.push(`catalog.ko.md: summary must contain Korean text`);
  }
  const useWhen = typeof fm["use-when"] === "string" ? fm["use-when"] : "";
  if (useWhen.length < 8 || useWhen.length > 220) {
    found.push(`catalog.${locale}.md: use-when must be 8-220 characters`);
  }
  if (fm["not-for"] !== undefined) {
    const notFor = typeof fm["not-for"] === "string" ? fm["not-for"] : "";
    if (notFor.length < 8 || notFor.length > 220) {
      found.push(`catalog.${locale}.md: not-for must be 8-220 characters`);
    }
  }
  const prompts = fm["sample-prompts"];
  if (!Array.isArray(prompts) || prompts.length < 1 || prompts.length > 4) {
    found.push(`catalog.${locale}.md: sample-prompts must list 1-4 entries`);
  } else {
    for (const p of prompts) {
      if (typeof p !== "string" || p.length < 8 || p.length > 180) {
        found.push(`catalog.${locale}.md: sample-prompts entries must be 8-180 characters`);
      }
    }
  }
  return found;
}
