import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { buildCatalogReport, formatReportMarkdown } from "./catalog-report.mjs";

function writeSkill(base, plugin, slug, frontmatter) {
  const pluginDir = join(base, "plugins", plugin);
  mkdirSync(join(pluginDir, ".claude-plugin"), { recursive: true });
  mkdirSync(join(pluginDir, "skills", slug), { recursive: true });
  writeFileSync(join(pluginDir, "skills", slug, "SKILL.md"), `---\n${frontmatter}\n---\n\n# ${slug}\n`);
}

function makeMarketplace(root, name, tier, plugins) {
  const dir = join(root, name);
  mkdirSync(join(dir, ".claude-plugin"), { recursive: true });
  writeFileSync(
    join(dir, ".claude-plugin", "marketplace.json"),
    JSON.stringify({
      name,
      metadata: { tier },
      plugins: plugins.map((p) => ({ name: p, source: `./plugins/${p}`, description: `${p} skills` })),
    }),
  );
  return dir;
}

test("buildCatalogReport aggregates tiers, runtimes, coverage, and duplicates", () => {
  const root = mkdtempSync(join(tmpdir(), "catalog-report-test-"));
  try {
    const openDir = makeMarketplace(root, "open-mkt", "open", ["kr-legal"]);
    writeSkill(
      openDir,
      "kr-legal",
      "sample-alpha",
      [
        "name: sample-alpha",
        "description: Reviews privacy notices under PIPA. Use when launching in Korea.",
        "metadata:",
        "  tier: open",
        "  level: L2",
        "  domain: compliance",
        "  install: optional",
        "  version: 1.0.0",
        "  verified-runtimes: [claude-code, codex-cli]",
        "  tags: [privacy, pipa]",
        "  summary-i18n:",
        "    fr: Controle les clauses obligatoires de confidentialite avant publication.",
      ].join("\n"),
    );

    const freeDir = makeMarketplace(root, "free-mkt", "free", ["kr-legal-plus"]);
    writeSkill(
      freeDir,
      "kr-legal-plus",
      "sample-alpha",
      [
        "name: sample-alpha",
        "description: Extended check. Use when auditing existing notices.",
        "metadata:",
        "  tier: free",
        "  level: L3",
        "  domain: compliance",
        "  install: optional",
        "  verified-runtimes: [claude-code]",
      ].join("\n"),
    );

    const report = buildCatalogReport([openDir, freeDir]);
    assert.equal(report.totals.skills, 2);
    assert.equal(report.totals.plugins, 2);
    assert.equal(report.totals.tiers.open.skills, 1);
    assert.equal(report.totals.tiers.free.skills, 1);
    assert.equal(report.runtimes["claude-code"].count, 2);
    assert.equal(report.runtimes["codex-cli"].count, 1);
    assert.equal(report.coverage.version.count, 1);
    assert.equal(report.coverage.verifiedRuntimes.percent, 100);
    assert.equal(report.coverage.summaryI18n.count, 1);
    assert.equal(report.coverage.tags.count, 1);
    assert.deepEqual(report.duplicates, [{ slug: "sample-alpha", tiers: ["free", "open"] }]);

    const md = formatReportMarkdown(report);
    assert.match(md, /# Marketplace Catalog Report/);
    assert.match(md, /\| `claude-code` \| 2 \|/);
    assert.match(md, /## Duplicate Slugs/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
