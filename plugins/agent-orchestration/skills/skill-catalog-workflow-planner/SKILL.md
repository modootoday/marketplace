---
name: skill-catalog-workflow-planner
description: Audit or plan multi-stage agent workflows over an existing skill catalog using only existing catalog primitives (skill_find, skill_catalog, skill_describe) to build catalog-grounded DAGs with one-skill-per-worker isolation, whole-graph binary and secret preflight, typed artifact handoffs, separation-of-duties verification stages, and explicit uncovered-gap fallback disclosure. Use when auditing or decomposing a composite multi-domain goal that spans three or more catalog skills into a deterministic DAG without inventing unregistered slugs or stacking incompatible skills in one worker. Not for single-skill lookups loading one or two skills (skill-catalog-navigator) or executing live paid remote jobs directly.
metadata:
  tier: open
  level: L3
  domain: agent-orchestration
  install: optional
  output-license: "the user's own workflow specification and stage plan; the skill adds no third-party content"
  keywords: [skill catalog, workflow planner, dag, single-skill isolation, preflight, sod verification, gap disclosure, mcp]
  tags: [agent-orchestration, planning, catalog-routing, workflow-dag]
  verified-runtimes: [codex-cli]
---

# Skill Catalog Workflow Planner

Turn composite multi-domain requests into auditable, catalog-grounded stage graphs over an existing skill catalog server (`skill_find`, `skill_catalog`, `skill_describe`) without inventing missing skill slugs, cramming conflicting skill instructions into one worker context, or skipping whole-graph dependency preflight.

## Steps

1. Ground every stage in verified catalog metadata using existing discovery primitives only:
   - Query `skill_find` with plain task sentences and inspect group boundaries via `skill_catalog`, then call `skill_describe` for each candidate to read exact `name`, `metadata.tier`, `metadata.level`, `metadata.requires`, `metadata.approval`, `metadata.verified-runtimes`, and `metadata.output-license`.
   - Reject and flag any invented or unreturned skill slug verbatim; whenever no registered skill covers a required step, keep that stage explicitly marked `UNCOVERED / FIRST-PRINCIPLES FALLBACK` with concrete fallback guardrails rather than shoehorning an ill-fitting skill or fabricating a slug.
   - Operate strictly over existing catalog read/invocation primitives without assuming unshipped custom MCP orchestrator endpoints.
2. Enforce strict one-skill-per-worker (or one-skill-per-stage) execution isolation:
   - Never stack two or more full `SKILL.md` bodies with competing `## Output` contracts into a single worker prompt, and never issue shell brace-expansion reads (`skills/{a,b}/SKILL.md`) that defeat isolated skill activation tracking and mix formatting rules.
   - Assign each execution stage at most one target skill and define an explicit typed handoff artifact contract (`inputs`, `outputs`, `format`, `schema_check`) between upstream producers and downstream consumers.
3. Run whole-graph dependency, approval, and tier-safety preflight ahead of Stage 1:
   - Union `requires.bin`, `requires.env`, local file prerequisites, and `approval` flags across every stage before launching Stage 1 so missing tools or credentials fail fast before upstream stages waste compute or tokens.
   - Route stages with `L3`-`L5` audit or high-risk requirements (`approval: scripts` or destructive/external side effects) to verified runtimes (`verified-runtimes`) and explicit human approval gates, and place an independent Separation-of-Duties (SoD) verifier stage (`author != verifier`, reading artifacts directly) before final release claims.
4. Keep catalog discovery and preflight provenance strictly quarantined:
   - Quote every original plan defect verbatim (invented slugs, stacked skill counts, skipped binary/env probes, missing verifier stages, or premature ready claims) before presenting the corrected DAG.
   - Mark unexecuted `skill_describe` calls, unrun binary/env preflight checks (`which` / `--version`), and unexecuted stage runs explicitly as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings such as `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status block after section 4 (end section 4 immediately after the last quarantine row):

1. Catalog Discovery and Plan Defect Audit: quote verbatim every exact original stage and worker identifier (`stage_*` / worker names from the supplied draft), unregistered/invented skill slug, forced mismatched skill reuse, stacked multi-skill worker violation, omitted whole-graph preflight binary/env check, missing gap disclosure, and ungrounded ready claim before listing fixes.
2. Isolated Multi-Stage DAG and Artifact Handoff Spec: stage table (`stage_id`, `goal`, `coverage_status` as `COVERED (<slug>)` vs `UNCOVERED / FIRST-PRINCIPLES FALLBACK`, `single_assigned_skill`, `typed_handoff_artifact`, `independent_sod_verifier`) keeping strict one-skill-per-worker isolation over existing catalog primitives.
3. Whole-Graph Preflight, Level Routing, and Gap Fallback Matrix: unioned `requires.bin` / `requires.env` / `approval` preflight checklist failing fast before Stage 1, runtime readiness (`verified-runtimes` / `metadata.level`), and explicit first-principles fallback constraints for uncovered steps.
4. Verification Quarantine (`NOT OBSERVED / NOT VERIFIED`): explicit inventory marking unexecuted `skill_describe` lookups, unrun host binary/env probes, and unexecuted stage/verifier runs as `NOT OBSERVED / NOT VERIFIED`.
