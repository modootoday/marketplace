import assert from "node:assert/strict";
import { test } from "node:test";

import {
  CATALOG_I18N_FILE_RE,
  catalogI18nFindings,
  descriptionDriftFindings,
  duplicatePluginFindings,
  gatedNameFindings,
  installDefaultFindings,
  parseFrontmatter,
  pluginNamingFindings,
  promotionFindings,
  referenceFindings,
  skillFindings,
  trackedResultsFindings,
  unregisteredFindings,
} from "./skill-rules.mjs";
import { claimedRuntimes, parseReadme, withRuntimes } from "./verified-runtimes.mjs";

const DESCRIPTION = "Does one careful thing for the reader. Use when the reader asks for that thing.";

function front(metadataLines, extra = "") {
  const block = metadataLines.map((l) => `  ${l}`).join("\n");
  return parseFrontmatter(`---\nname: demo\ndescription: ${DESCRIPTION}\n${extra}metadata:\n${block}\n---\n`);
}

const BASE = ["level: L2", "domain: product-planning", "install: optional"];

function findings(tier, metadataLines, overrides = {}) {
  return skillFindings({
    tier,
    dirName: "demo",
    front: front([`tier: ${tier}`, ...metadataLines]),
    body: "",
    hasScripts: false,
    localeFiles: [],
    ...overrides,
  });
}

test("a complete open skill passes", () => {
  assert.deepEqual(findings("open", [...BASE, "keywords: [planning, scope]"]), []);
});

test("the frontmatter parser reads inline lists and one nested map", () => {
  const f = parseFrontmatter(
    `---\nname: a\ndescription: x\nmetadata:\n  tier: paid\n  keywords: [a, "b c"]\n  requires:\n    mcp: [mcp.modoo.today]\n---\n`,
  );
  assert.deepEqual(f.metadata, { tier: "paid", keywords: ["a", "b c"], requires: { mcp: ["mcp.modoo.today"] } });
  assert.deepEqual(f.unreadable, []);
});

test("required fields, enums and unknown keys are reported", () => {
  assert.deepEqual(findings("open", []), [
    "metadata.level missing",
    "metadata.domain missing",
    "metadata.install missing",
  ]);
  const wrong = findings("open", ["level: L9", "domain: Product", "install: always", "colour: red"]);
  assert.ok(wrong.includes("metadata.colour is not in schema v1"));
  assert.ok(wrong.some((m) => m.startsWith("metadata.level L9 is not one of")));
  assert.ok(wrong.some((m) => m.startsWith("metadata.install always is not one of")));
  assert.ok(wrong.includes("metadata.domain must be kebab-case"));
});

test("version is optional and, when present, three numbers", () => {
  assert.deepEqual(findings("open", [...BASE, "version: 1.0.0"]), []);
  assert.deepEqual(findings("open", [...BASE, "version: 0.12.3"]), []);
  assert.deepEqual(findings("open", BASE), []);
  for (const bad of ["1.0", "v1.0.0", "1.0.0-beta", "01.0.0", "1.0.0.0", "latest"]) {
    assert.deepEqual(
      findings("open", [...BASE, `version: ${bad}`]),
      ["metadata.version must be MAJOR.MINOR.PATCH, for example 1.0.0"],
      bad,
    );
  }
});

test("verified-runtimes accepts the five runtimes and rejects others and repeats", () => {
  assert.deepEqual(findings("open", [...BASE, "verified-runtimes: [claude-code, codex-cli]"]), []);
  const bad = findings("open", [...BASE, "verified-runtimes: [claude-code, claude-code, cursor]"]);
  assert.ok(bad.some((m) => m.startsWith("metadata.verified-runtimes cursor is not one of")));
  assert.ok(bad.includes("metadata.verified-runtimes lists a runtime twice"));
});

test("verified-runtimes is read from README rows that fired with a 1.00 with arm", () => {
  const readme = [
    "| Case | Skill | Without | With | Runs per arm |",
    "| --- | --- | --- | --- | --- |",
    "| `a-case` | alpha | 0.00 | 1.00 | 2 |",
    "| `b-case` | beta | 0.00 | 0.50 (open) | 2 |",
    "| `c-case` | gamma | 0.00 | 1.00 (open) | 2 |",
    "| `e-case` | epsilon | 1.00 | 1.00 | 2 |",
    "",
    "Codex scores, measured 20261006:",
    "",
    "| Case | Skill | Without | With | Skill fired |",
    "| --- | --- | --- | --- | --- |",
    "| `a-case` | alpha | 0.00 | 1.00 | 2 of 2 |",
    "| `d-case` | delta | 0.00 | 1.00 | 0 of 2 |",
    "",
    "| Runtime | Model | Case | Without | With | Fired | Date |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    "| Gemini CLI | gemini-3.8-flash | b-case | 0.00 | 1.00 | 2/2 | 20261006 |",
  ].join("\n");
  const { support } = parseReadme(readme, new Set(["alpha", "beta", "gamma", "delta", "epsilon"]));
  assert.equal(support.has("epsilon"), false);
  assert.deepEqual([...support.get("alpha")].sort(), ["claude-code", "codex-cli"]);
  assert.deepEqual([...support.get("beta")], ["gemini-cli"]);
  assert.equal(support.has("gamma"), false);
  assert.equal(support.has("delta"), false);
});

test("withRuntimes adds, replaces and removes only the verified-runtimes line", () => {
  const base = "---\nname: a\nmetadata:\n  tier: open\n  requires:\n    bin: [x]\n---\nbody\n";
  const added = withRuntimes(base, ["claude-code"]);
  assert.equal(added, base.replace("    bin: [x]\n", "    bin: [x]\n  verified-runtimes: [claude-code]\n"));
  assert.deepEqual(claimedRuntimes(added), ["claude-code"]);
  assert.equal(withRuntimes(added, ["claude-code", "codex-cli"]).includes("[claude-code, codex-cli]"), true);
  assert.equal(withRuntimes(added, []), base);
});

test("a skill labelled with another tier is rejected", () => {
  const f = skillFindings({
    tier: "open",
    dirName: "demo",
    front: front(["tier: free", ...BASE]),
    body: "",
    hasScripts: false,
    localeFiles: [],
  });
  assert.ok(f.includes("metadata.tier free in a open marketplace"));
});

test("level is complexity, not tier: open and free both accept L1-L5", () => {
  for (const tier of ["open", "free"]) {
    for (const level of ["L1", "L3", "L5"]) {
      assert.deepEqual(findings(tier, [`level: ${level}`, "domain: x", "install: optional"]), []);
    }
  }
});

test("open, free and paid keywords are plain ASCII; internal keywords may use any language", () => {
  assert.ok(findings("open", [...BASE, "keywords: [café menu]"]).includes("metadata.keywords must be English in the open tier"));
  assert.ok(findings("free", [...BASE, "keywords: [café menu]"]).includes("metadata.keywords must be English in the free tier"));
  assert.deepEqual(findings("internal", ["level: L4", "domain: x", "install: optional", "keywords: [café menu]"]), []);
});

test("asset skills declare an output licence, and skills with scripts declare approval", () => {
  assert.ok(findings("open", ["level: L2", "domain: asset-image", "install: optional"]).includes("metadata.output-license missing"));
  assert.ok(findings("open", BASE, { hasScripts: true }).includes("metadata.approval missing"));
  assert.deepEqual(findings("open", [...BASE, "approval: scripts"], { hasScripts: true }), []);
});

test("open may not pair or call server tools, and caps install default", () => {
  const f = findings("open", [...BASE, "pair: [x]", "server-tools: [job_submit]"]);
  assert.ok(f.includes("metadata.pair is not allowed in the open tier"));
  assert.ok(f.includes("metadata.server-tools is not allowed in the open tier"));
  assert.deepEqual(installDefaultFindings(Array(5).fill({ install: "default" }), "open"), []);
  assert.equal(installDefaultFindings(Array(6).fill({ install: "default" }), "open").length, 1);
  assert.ok(findings("free", ["level: L4", "domain: x", "install: default"]).includes("metadata.install default is not allowed in the free tier"));
});

test("paid needs server tools, licence and approval, and estimates before it submits", () => {
  const paid = ["level: L2", "domain: asset-image", "install: catalog-only"];
  const missing = findings("paid", paid);
  assert.ok(missing.includes("metadata.server-tools missing"));
  assert.ok(missing.includes("metadata.output-license missing"));
  assert.ok(missing.includes("metadata.approval missing"));
  const full = [...paid, "server-tools: [job_estimate, job_submit]", "output-license: commercial", "approval: none"];
  assert.deepEqual(findings("paid", full, { body: "Call job_estimate, then job_submit." }), []);
  assert.ok(
    findings("paid", full, { body: "Call job_submit at once. Later job_estimate." }).includes(
      "job_estimate must come before job_submit in the body",
    ),
  );
  assert.ok(findings("paid", [...full.slice(0, 3), "server-tools: [run_anything]", "output-license: c", "approval: none"]).some((m) => m.includes("not a job_* tool")));
});

test("declared locales match the reference files present", () => {
  assert.deepEqual(findings("open", [...BASE, "locales: [ko]"], { localeFiles: ["ko"] }), []);
  assert.ok(findings("open", BASE, { localeFiles: ["ko"] }).some((m) => m.startsWith("metadata.locales")));
});

test("internal skills may be described in any language, never install by default, and name any tier", () => {
  const f = skillFindings({
    tier: "internal",
    dirName: "demo",
    front: parseFrontmatter(
      "---\nname: demo\ndescription: Procédure à suivre quand on modifie une règle de marque, numéro et justification compris.\nmetadata:\n  tier: internal\n  level: L4\n  domain: brand-sot\n  install: catalog-only\n---\n",
    ),
    body: "",
    hasScripts: false,
    localeFiles: [],
  });
  assert.deepEqual(f, []);
  assert.ok(findings("internal", ["level: L2", "domain: x", "install: default"]).includes("metadata.install default is not allowed in the internal tier"));
  const catalog = new Map([["paid-skill", "paid"], ["inner", "internal"]]);
  assert.deepEqual(referenceFindings({ tier: "internal", name: "demo", front: front(["pair: [paid-skill]"]), body: "" }, catalog), []);
  assert.deepEqual(referenceFindings({ tier: "open", name: "demo", front: front([]), body: "see inner" }, catalog), [
    "body names inner, a internal skill, from the open tier",
  ]);
});

test("an open description that names a gated skill fails like the body", () => {
  const catalog = new Map([["free-skill", "free"]]);
  const described = { ...front([]), description: "Use when X. Not for Y (use free-skill instead)." };
  assert.deepEqual(referenceFindings({ tier: "open", name: "demo", front: described, body: "" }, catalog), [
    "description names free-skill, a free skill, from the open tier",
  ]);
});

test("references run down the tiers only, and a pair must resolve", () => {
  const catalog = new Map([
    ["open-skill", "open"],
    ["free-skill", "free"],
    ["paid-skill", "paid"],
  ]);
  const ref = (tier, pair, body) =>
    referenceFindings({ tier, name: "demo", front: front(pair ? [`pair: [${pair}]`] : []), body }, catalog);
  assert.deepEqual(ref("paid", "open-skill, free-skill", ""), []);
  assert.deepEqual(ref("free", "free-skill", ""), ["metadata.pair free-skill is a free skill"]);
  assert.deepEqual(ref("free", "ghost", ""), ["metadata.pair ghost is not in any catalog given"]);
  assert.deepEqual(ref("open", null, "Then run paid-skill for the rest."), [
    "body names paid-skill, a paid skill, from the open tier",
  ]);
  assert.deepEqual(ref("open", null, "Then run open-skill-extended."), []);
});

test("a plugin directory with skills and no marketplace entry is reported as unregistered", () => {
  assert.deepEqual(unregisteredFindings(["a", "b"], ["a", "b"]), []);
  assert.deepEqual(unregisteredFindings(["a", "ghost"], ["a"]), [
    "plugin directory ghost has skills but no marketplace.json entry; register it or remove it",
  ]);
});

test("tracked eval results fail, other tracked eval files do not", () => {
  assert.deepEqual(trackedResultsFindings(["plugins/a/evals/case/prompt.md", "plugins/a/README.md"]), []);
  assert.equal(trackedResultsFindings(["plugins/a/evals/results/run.json", "plugins/b/evals/results/x/y.md"]).length, 2);
});

test("all four tiers enforce their plugin naming suffixes without colliding with open", () => {
  assert.deepEqual(pluginNamingFindings("open", ["a"]), []);
  assert.deepEqual(pluginNamingFindings("open", ["a-plus", "b-pro", "c-internal"]), [
    "plugin a-plus must not end in -plus in the open tier",
    "plugin b-pro must not end in -pro in the open tier",
    "plugin c-internal must not end in -internal in the open tier",
  ]);
  assert.deepEqual(pluginNamingFindings("free", ["a-plus"]), []);
  assert.deepEqual(pluginNamingFindings("free", ["a", "a-pro"]), [
    "plugin a must end in -plus in the free tier",
    "plugin a-pro must end in -plus in the free tier",
  ]);
  assert.deepEqual(pluginNamingFindings("paid", ["a-pro"]), []);
  assert.deepEqual(pluginNamingFindings("paid", ["a", "paid-a", "a-plus"]), [
    "plugin a must end in -pro in the paid tier",
    "plugin paid-a must end in -pro in the paid tier",
    "plugin a-plus must end in -pro in the paid tier",
  ]);
  assert.deepEqual(pluginNamingFindings("internal", ["a-internal"]), []);
  assert.deepEqual(pluginNamingFindings("internal", ["a", "a-plus", "a-pro"]), [
    "plugin a must end in -internal in the internal tier",
    "plugin a-plus must end in -internal in the internal tier",
    "plugin a-pro must end in -internal in the internal tier",
  ]);
});

test("a plugin name that exists in two tiers fails", () => {
  const others = new Map([["free", ["x-plus"]], ["paid", ["x"]]]);
  assert.deepEqual(duplicatePluginFindings(["y"], others), []);
  assert.deepEqual(duplicatePluginFindings(["x"], others), ["plugin x also exists in the paid tier"]);
});

test("descriptions of marketplace, plugin.json and gemini-extension.json must match", () => {
  const same = { name: "p", entry: "One.", plugin: "One.", gemini: undefined };
  assert.deepEqual(descriptionDriftFindings(same), []);
  assert.deepEqual(descriptionDriftFindings({ ...same, gemini: "One." }), []);
  assert.equal(descriptionDriftFindings({ ...same, plugin: "Two." }).length, 1);
  assert.equal(descriptionDriftFindings({ ...same, gemini: "Two." }).length, 1);
});

test("an open file naming a skill that exists only in a gated catalog fails", () => {
  const catalog = new Map([["open-skill", "open"], ["gated-skill", "free"], ["shared", "paid"]]);
  const own = new Set(["open-skill", "shared"]);
  assert.deepEqual(gatedNameFindings("run open-skill and shared", catalog, own), []);
  assert.deepEqual(gatedNameFindings("grader checks gated-skill fired", catalog, own), [
    "names gated-skill, a free skill, from the open tier",
  ]);
  assert.deepEqual(gatedNameFindings("gated-skill-extended", catalog, own), []);
});

test("parseFrontmatter keeps commas inside quoted inline list entries", () => {
  const f = parseFrontmatter(
    '---\nname: demo\ndescription: Does one careful thing. Use when needed.\nmetadata:\n  tier: open\n  level: L2\n  domain: product-planning\n  install: optional\n  sample-prompts:\n    ko: ["Check PIPA, then list gaps", "Review privacy policy"]\n---\n',
  );
  assert.deepEqual(f.metadata["sample-prompts"], {
    ko: ["Check PIPA, then list gaps", "Review privacy policy"],
  });
});

test("summary-i18n, sample-prompts, and tags validate cleanly", () => {
  const valid = parseFrontmatter(
    '---\nname: demo\ndescription: Does one careful thing. Use when the reader asks.\nmetadata:\n  tier: open\n  level: L2\n  domain: product-planning\n  install: optional\n  tags: [privacy, compliance]\n  summary-i18n:\n    fr: Verifie les mentions obligatoires de confidentialite et les lacunes.\n  sample-prompts:\n    fr: ["Verifier les mentions legales requises", "Controler les formulaires de consentement"]\n---\n',
  );
  assert.deepEqual(
    skillFindings({ tier: "open", dirName: "demo", front: valid, body: "", hasScripts: false, localeFiles: [] }),
    [],
  );

  const invalidTags = findings("open", [...BASE, "tags: [InvalidTag, dup, dup]"]);
  assert.ok(invalidTags.some((m) => m.includes("kebab-case")));
  assert.ok(invalidTags.includes("metadata.tags lists a tag twice"));

  const invalidSummary = parseFrontmatter(
    "---\nname: demo\ndescription: Does one careful thing. Use when the reader asks.\nmetadata:\n  tier: open\n  level: L2\n  domain: product-planning\n  install: optional\n  summary-i18n:\n    kor: short\n---\n",
  );
  const sFindings = skillFindings({
    tier: "open",
    dirName: "demo",
    front: invalidSummary,
    body: "",
    hasScripts: false,
    localeFiles: [],
  });
  assert.ok(sFindings.some((m) => m.includes("2-letter locale code")));
  assert.ok(sFindings.some((m) => m.includes("10-240 character string")));
});

test("promotionFindings enforces target tier rules and open isolation", () => {
  const catalog = new Map([
    ["open-helper", "open"],
    ["secret-free-skill", "free"],
  ]);
  const freeFront = front([...BASE, "pair: [open-helper]", "keywords: [café]"], "");
  const blockers = promotionFindings({
    fromTier: "free",
    toTier: "open",
    skill: {
      dirName: "demo",
      front: freeFront,
      body: "Fallback to secret-free-skill when blocked.",
      hasScripts: false,
      localeFiles: [],
    },
    catalog,
  });
  assert.ok(blockers.includes("metadata.pair is not allowed in the open tier"));
  assert.ok(blockers.includes("metadata.keywords must be English in the open tier"));
  assert.ok(blockers.some((m) => m.includes("names secret-free-skill, a free skill")));

  const paidBlockers = promotionFindings({
    fromTier: "open",
    toTier: "paid",
    skill: {
      dirName: "demo",
      front: front(BASE),
      body: "Call job_submit right away.",
      hasScripts: false,
      localeFiles: [],
    },
    catalog,
  });
  assert.ok(paidBlockers.includes("metadata.server-tools missing"));
  assert.ok(paidBlockers.includes("metadata.output-license missing"));
  assert.ok(paidBlockers.includes("metadata.approval missing"));

  assert.deepEqual(
    promotionFindings({
      fromTier: "free",
      toTier: "open",
      skill: {
        dirName: "demo",
        front: front([...BASE, "keywords: [planning]"]),
        body: "Clean body with open-helper only.",
        hasScripts: false,
        localeFiles: [],
      },
      catalog,
    }),
    [],
  );
});

test("free and paid tiers enforce English-surface and emoji bans matching open tier", () => {
  for (const tier of ["free", "paid"]) {
    const extra = tier === "paid" ? ["output-license: CC-BY-4.0", "approval: hooks", "server-tools: [job_submit]"] : [];
    const frontWithKr = parseFrontmatter(
      [
        "---",
        "name: demo",
        `description: ${DESCRIPTION}`,
        "metadata:",
        `  tier: ${tier}`,
        "  level: L2",
        "  domain: product-planning",
        "  install: optional",
        ...extra.map((l) => `  ${l}`),
        "  keywords: [planning, \uD55C\uAD6D\uC5B4]",
        "  summary-i18n:",
        "    ko: \uD55C\uAD6D\uC5B4 \uC694\uC57D \uC124\uBA85\uC785\uB2C8\uB2E4 \uD14C\uC2A4\uD2B8 \uBB38\uAD6C.",
        "  sample-prompts:",
        '    ko: ["\uD55C\uAD6D\uC5B4 \uD504\uB86C\uD504\uD2B8 \uC608\uC2DC \uD14C\uC2A4\uD2B8\uC785\uB2C8\uB2E4."]',
        "---",
        "",
      ].join("\n"),
    );
    const out = skillFindings({
      tier,
      dirName: "demo",
      front: frontWithKr,
      body: `Use job_submit after \uD55C\uAD6D\uC5B4 body check ${String.fromCodePoint(0x1f600)}.`,
      hasScripts: true,
      localeFiles: [],
    });
    assert.ok(out.includes(`metadata.keywords must be English in the ${tier} tier`));
    assert.ok(out.some((m) => m.includes("SKILL.md body must be English")));
    assert.ok(out.some((m) => m.includes("SKILL.md body must not contain emoji")));
    assert.ok(out.some((m) => m.includes("metadata.summary-i18n.ko must not contain Korean")));
    assert.ok(out.some((m) => m.includes("metadata.sample-prompts.ko entries must not contain Korean")));
  }

  const internalFront = parseFrontmatter(
    `---\nname: demo\ndescription: ${DESCRIPTION}\nmetadata:\n  tier: internal\n  level: L2\n  domain: product-planning\n  install: optional\n  keywords: [\uACC4\uD68D]\n---\n`,
  );
  assert.deepEqual(
    skillFindings({ tier: "internal", dirName: "demo", front: internalFront, body: "\uD55C\uAD6D\uC5B4 \uBCF8\uBB38", hasScripts: false, localeFiles: [] }),
    [],
  );
});

test("catalogI18nFindings validates references/catalog.<locale>.md rules across tiers", () => {
  const koText = "\uD55C\uAD6D\uC5B4 \uC694\uC57D \uD14C\uC2A4\uD2B8 \uBB38\uC7A5\uC785\uB2C8\uB2E4.";
  const koCond = "\uD55C\uAD6D\uC5B4 \uC801\uC6A9 \uC870\uAC74 \uC124\uBA85\uC785\uB2C8\uB2E4.";
  const koNotFor = "\uC77C\uBC18 \uC601\uBB38 \uC791\uC5C5\uC5D0\uB294 \uB9DE\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.";
  const koPrompt1 = "\uD14C\uC2A4\uD2B8 \uD504\uB86C\uD504\uD2B8 \uC608\uC2DC 1\uBC88\uC785\uB2C8\uB2E4.";
  const koPrompt2 = "\uD14C\uC2A4\uD2B8 \uD504\uB86C\uD504\uD2B8 \uC608\uC2DC 2\uBC88\uC785\uB2C8\uB2E4.";
  const validKo = [
    "---",
    `summary: "${koText}"`,
    `use-when: "${koCond}"`,
    `not-for: "${koNotFor}"`,
    "sample-prompts:",
    `  - "${koPrompt1}"`,
    `  - "${koPrompt2}"`,
    "---",
    "",
    "# Demo (KO catalog metadata)",
  ].join("\n");
  assert.deepEqual(catalogI18nFindings({ tier: "open", dirName: "demo", locale: "ko", raw: validKo }), []);
  assert.deepEqual(catalogI18nFindings({ tier: "free", dirName: "demo", locale: "ko", raw: validKo }), []);
  assert.deepEqual(catalogI18nFindings({ tier: "paid", dirName: "demo", locale: "ko", raw: validKo }), []);

  const validJa = [
    "---",
    'summary: "\u3053\u306E\u30B9\u30AD\u30EB\u306F\u30AB\u30BF\u30ED\u30B0\u7528\u306E\u65E5\u672C\u8A9E\u8981\u7D04\u3067\u3059\u3002"',
    'use-when: "\u65E5\u672C\u8A9E\u306E\u30AC\u30A4\u30C9\u304C\u5FC5\u8981\u306A\u3068\u304D\u306B\u4F7F\u3044\u307E\u3059\u3002"',
    'not-for: "\u5225\u306E\u5358\u4F53\u4F5C\u696D\u306B\u306F\u5411\u304D\u307E\u305B\u3093\u3002"',
    "sample-prompts:",
    '  - "\u65E5\u672C\u8A9E\u30B5\u30F3\u30D7\u30EB\u30D7\u30ED\u30F3\u30D7\u30C8\u3092\u4F5C\u6210\u3057\u3066\u304F\u3060\u3055\u3044\u3002"',
    "---",
    "",
    "# Demo (JA catalog metadata)",
  ].join("\n");
  assert.deepEqual(catalogI18nFindings({ tier: "open", dirName: "demo", locale: "ja", raw: validJa }), []);

  const badJa = validJa.replace("\u65E5\u672C\u8A9E\u306E", "\uD55C\uAD6D\uC5B4 ");
  const jaErrors = catalogI18nFindings({ tier: "open", dirName: "demo", locale: "ja", raw: badJa });
  assert.ok(jaErrors.some((m) => m.includes("Korean text outside .ko.md")));

  const missingPrompt = '---\nsummary: "\uC9E7\uC74C"\nuse-when: "\uC801\uC808\uD55C \uC870\uAC74 \uC124\uBA85\uC785\uB2C8\uB2E4."\n---\n';
  const shortErrors = catalogI18nFindings({ tier: "open", dirName: "demo", locale: "ko", raw: missingPrompt });
  assert.ok(shortErrors.some((m) => m.includes("summary must be 10-240 characters")));
  assert.ok(shortErrors.some((m) => m.includes("sample-prompts must list 1-4 entries")));

  assert.equal(CATALOG_I18N_FILE_RE.test("catalog.ko.md"), true);
  assert.equal(CATALOG_I18N_FILE_RE.test("catalog.ja.md"), true);
  assert.equal(CATALOG_I18N_FILE_RE.test("checklist.ko.md"), false);
});
