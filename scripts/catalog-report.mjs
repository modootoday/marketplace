#!/usr/bin/env node
// Summarizes marketplace tiers, verified runtime coverage, metadata completeness, and duplicates.
//
// Usage: node scripts/catalog-report.mjs <marketplace dir> [--catalog <other marketplace>]... [--json | --markdown]

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

import { parseFrontmatter } from "./skill-rules.mjs";
import { RUNTIMES } from "./verified-runtimes.mjs";

const toArray = (value) => (value === undefined ? [] : Array.isArray(value) ? value : [value]);

function readMarketplaceSkills(root) {
  const manifestPath = join(root, ".claude-plugin", "marketplace.json");
  if (!existsSync(manifestPath)) return null;
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const tier = manifest.metadata?.tier ?? "unknown";
  const plugins = [];
  const skills = [];

  for (const plugin of manifest.plugins ?? []) {
    const pluginDir = resolve(root, plugin.source ?? "");
    plugins.push(plugin.name ?? "");
    const skillsDir = join(pluginDir, "skills");
    if (!existsSync(skillsDir)) continue;
    for (const dirName of readdirSync(skillsDir).sort()) {
      const skillPath = join(skillsDir, dirName, "SKILL.md");
      if (!existsSync(skillPath)) continue;
      const front = parseFrontmatter(readFileSync(skillPath, "utf8"));
      skills.push({
        tier,
        plugin: plugin.name ?? "",
        slug: dirName,
        metadata: front?.metadata ?? {},
      });
    }
  }
  return { tier, plugins, skills };
}

function pct(count, total) {
  if (total === 0) return 0;
  return Math.round((count / total) * 1000) / 10;
}

/**
 * Aggregates coverage, runtime support, and tier totals across marketplace directories.
 * @param {string[]} marketplaceDirs
 */
export function buildCatalogReport(marketplaceDirs) {
  const tiers = {};
  const allSkills = [];
  const slugTiers = new Map();

  for (const dir of marketplaceDirs) {
    const parsed = readMarketplaceSkills(resolve(dir));
    if (!parsed) continue;
    const entry = tiers[parsed.tier] ?? { plugins: 0, skills: 0 };
    entry.plugins += parsed.plugins.length;
    entry.skills += parsed.skills.length;
    tiers[parsed.tier] = entry;
    for (const s of parsed.skills) {
      allSkills.push(s);
      const set = slugTiers.get(s.slug) ?? new Set();
      set.add(s.tier);
      slugTiers.set(s.slug, set);
    }
  }

  const runtimes = Object.fromEntries(RUNTIMES.map((r) => [r, { count: 0, byTier: {} }]));
  const rawCounts = {
    version: 0,
    verifiedRuntimes: 0,
    summaryI18n: 0,
    samplePrompts: 0,
    tags: 0,
    locales: 0,
    approval: 0,
    pair: 0,
  };

  for (const s of allSkills) {
    const m = s.metadata;
    if (m.version) rawCounts.version += 1;
    const vr = toArray(m["verified-runtimes"]);
    if (vr.length > 0) rawCounts.verifiedRuntimes += 1;
    for (const r of vr) {
      if (!runtimes[r]) continue;
      runtimes[r].count += 1;
      runtimes[r].byTier[s.tier] = (runtimes[r].byTier[s.tier] ?? 0) + 1;
    }
    if (m["summary-i18n"] && Object.keys(m["summary-i18n"]).length > 0) rawCounts.summaryI18n += 1;
    if (m["sample-prompts"] && Object.keys(m["sample-prompts"]).length > 0) rawCounts.samplePrompts += 1;
    if (toArray(m.tags).length > 0) rawCounts.tags += 1;
    if (toArray(m.locales).length > 0) rawCounts.locales += 1;
    if (m.approval) rawCounts.approval += 1;
    if (toArray(m.pair).length > 0) rawCounts.pair += 1;
  }

  const totalSkills = allSkills.length;
  const totalPlugins = Object.values(tiers).reduce((sum, t) => sum + t.plugins, 0);
  const coverage = Object.fromEntries(
    Object.entries(rawCounts).map(([k, count]) => [k, { count, percent: pct(count, totalSkills) }]),
  );

  const duplicates = [...slugTiers.entries()]
    .filter(([, set]) => set.size > 1)
    .map(([slug, set]) => ({ slug, tiers: [...set].sort() }))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  return {
    totals: { skills: totalSkills, plugins: totalPlugins, tiers },
    runtimes,
    coverage,
    duplicates,
  };
}

export function formatReportMarkdown(report) {
  const lines = [
    "# Marketplace Catalog Report",
    "",
    `- Total skills: **${report.totals.skills}**`,
    `- Total plugins: **${report.totals.plugins}**`,
    `- Cross-tier duplicate slugs: **${report.duplicates.length}**`,
    "",
    "## Tiers",
    "",
    "| Tier | Plugins | Skills |",
    "| --- | ---: | ---: |",
  ];
  for (const [tier, counts] of Object.entries(report.totals.tiers)) {
    lines.push(`| ${tier} | ${counts.plugins} | ${counts.skills} |`);
  }

  lines.push("", "## Verified Runtimes", "", "| Runtime | Skills | By tier |", "| --- | ---: | --- |");
  for (const [runtime, info] of Object.entries(report.runtimes)) {
    const breakdown = Object.entries(info.byTier)
      .map(([t, n]) => `${t}: ${n}`)
      .join(", ") || "-";
    lines.push(`| \`${runtime}\` | ${info.count} | ${breakdown} |`);
  }

  lines.push("", "## Metadata Coverage", "", "| Field | Count | Coverage |", "| --- | ---: | ---: |");
  for (const [field, stat] of Object.entries(report.coverage)) {
    lines.push(`| \`${field}\` | ${stat.count} | ${stat.percent}% |`);
  }

  if (report.duplicates.length > 0) {
    lines.push("", "## Duplicate Slugs", "");
    for (const dup of report.duplicates) {
      lines.push(`- \`${dup.slug}\`: ${dup.tiers.join(", ")}`);
    }
  }

  return `${lines.join("\n")}\n`;
}

function main() {
  const args = process.argv.slice(2);
  const dirs = [];
  let format = "markdown";
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--catalog" && args[i + 1]) dirs.push(args[++i]);
    else if (args[i] === "--json") format = "json";
    else if (args[i] === "--markdown") format = "markdown";
    else dirs.push(args[i]);
  }
  if (dirs.length === 0) dirs.push(".");
  const report = buildCatalogReport(dirs);
  if (format === "json") {
    console.log(JSON.stringify(report, null, 2));
  } else {
    process.stdout.write(formatReportMarkdown(report));
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
