# Governance and Canon Blueprint

Portable reference blueprint for Gate 0 project bootstrap. Adapt field syntax to the project's spec validator (for example, `https://specfold.build`) without weakening any invariant.

## 1. One Home per Rule

| Rule Kind | Definition | Canonical Home | Instruction File (`AGENTS.md`) Role | Evolution Rule |
| --- | --- | --- | --- | --- |
| Check | Machine-refusable condition | Hook or CI guard config | 1-line summary + rule id only | Keep doc index and guard aligned in the same commit |
| Judgment | Human/agent-applied design call | Scoped instruction file where it applies, with its reason | Full rule stated once | Reported failed twice -> promote to Check or delete |
| Fact | Counts, lists, paths, inventories | Source files or generated output | Cite generated path or derive at runtime | Never copy mutable lists/counts by hand |

### Single Canonical Instruction File per Scope

- Root `AGENTS.md`: always-on mandates, rule index pointer, Gate 0 / safety invariants.
- Path-scoped rules: glob-bound conventions loaded only when working inside matching paths.
- Unit/package `AGENTS.md`: unit invariants plus build/test commands only. Zero point-in-time history, TODO lists, or API dumps. English only.
- Tool aliases (for example `CLAUDE.md`): symlink or single-line import pointing to `AGENTS.md`. Never duplicate rule prose across tools.
- Enforce explicit byte/line budgets on every instruction file via CI or pre-commit check.

## 2. Spec Root & Deliverable Matrix

Default spec root: `.spec/` (non-published). Never place ADRs, specs, plans, or evidence under a static-host-published directory such as `docs/`.

| Artifact | Purpose | Required Parts | Lifecycle / Mutability |
| --- | --- | --- | --- |
| `GOVERNANCE.md` | Authority, Gate 0 stop, branch/hook/release rules | Scope, rule-kind homes, approval gates, leak prevention | Updated via PR + ADR when reversing policy |
| `CONVENTIONS.md` | Code, layout, UTC, security, verification standards | Comments, formatting, time, structure, deps, E2E | Every invariant cites its check command or `manual` |
| `SOT_INDEX.md` | Single lookup table for active invariants | Id, owner, check mode (`automated` / `manual`), status | Generated where possible; no duplicated prose |
| `ADR-001`..`ADR-004` | Baseline architectural decisions | Context, Decision, Alternatives rejected, Consequences, Reversal conditions | Immutable once accepted; supersede with new ADR |
| Plans (`.spec/plan/`) | Proposals, investigations, rollouts | Outcome, Authority, Evidence, Unverified, Phases, Rollback | Never deleted; bidirectional supersede links |
| Evidence (`.spec/evidence/`) | Real runtime verification outputs | Command, environment, date (UTC), result | Immutable snapshot per verification run |

## 3. Code, Prose, Time & Supply-Chain Canon

| Area | Standard | Allowed Exception |
| --- | --- | --- |
| Comments | Off by default; English only; why-only; max 3 lines; file header max 6 | Public SDK doc comments where source is published directly |
| Comment bans | No restated code, history, incident retros, alternative reviews, quoted UI text, backticks, persuasive prose | None |
| Emojis | Zero emojis in code, comments, prompts, docs; tables use `O` / `X` / `△` | Typographic symbols (`©`, `®`, `™`, `↔`) |
| Statements | One statement per line; no `;` joining; no one-line `else`; early returns/guards | `for (;;)` loop headers |
| Ternaries | Max 1 level; nested -> `if` or lookup table; 3+ chained `??` -> helper | Conditional UI markup; single `x ?? "default"` |
| Formatting | Formatter owns width/wrapping only; humans/agents hand-lay statement structure | Generated code excluded from manual layout edits |
| Timestamps | Strictly UTC internally; ban local-timezone getters in domain/storage | Local TZ conversion inside presentation layer only |
| Primary-source CVEs | Record advisory id, affected range, fixed version, read date, resolved lock/artifact version | None |
| Pinning & cooldown | Exact dependency versions + 14-day registry release-age cooldown | Urgent security fix with recorded pkg, version, advisory id, reason, date, 14-day expiry |
| Triage order | Reach order (`prod -> build -> test/dev`), severity within each, with call-path proof | None; minification or passing unit tests are not proof |
| Fix closure | Direct deps fixed first; forced transitives document removal condition; base images digest-pinned | Closed only when shipped artifact/container carries fixed version |

## 4. Portable Git Rulesets, CI/CD & Hook Categories

Audit organization `.github` templates and sibling repositories *before* creating workflow files or naming runner labels. Never invent custom runner labels when org conventions are unknown; use parameterized expressions or ask the owner.

### Ruleset Baseline

| Target | Required Rules | Bypass Actors |
| --- | --- | --- |
| Default branch (`main`) | `deletion`, `non_fast_forward`, `required_linear_history`, `required_status_checks` | `[]` (none) |
| Submodule / gitlink repos | `deletion`, `non_fast_forward` | `[]` (none) |

### PR Template (Four Sections)

1. **`What changed`** — Atomic scope of the change.
2. **`What was run`** — Exact commands, denominators/counts, and what was NOT run.
3. **`What it touches`** — Checkboxes or list covering lockfile, code, rules, docs, pins, schema.
4. **`Records`** — Linked ADR, plan, SoT, or change ids.

### Portable CI Gate Checklist

- `permissions: contents: read` by default (grant write only on the specific release/job step that requires it).
- `concurrency` group with `cancel-in-progress: true` on pull requests.
- Third-party GitHub Actions pinned by full commit SHA (not mutable tags).
- Downloaded CLI binaries verified with `sha256sum -c` before execution.
- Short explicit `timeout-minutes` (typically 5-10 min for checks).
- Weekly grouped dependency updates with `open-pull-requests-limit: 1` and a root `CODEOWNERS` file.
- Automated public-surface leak scan on any public or published repository (internal hostnames, org identifiers, absolute user paths, internal spec/ADR paths, internal email domains, emojis, non-public language text).

### Fail-Closed Hook Categories

| Stage | Guard Category | Purpose |
| --- | --- | --- |
| Pre-tool / Shell | No in-place stream editors (`sed -i`, `perl -i`, `awk -i`) | Force deterministic surgical edits |
| Pre-tool / Shell | No heredocs/here-strings or stdin interpreters | Prevent silent shell expansion or truncation |
| Pre-tool / Shell | No hook-bypass flags (`--no-verify`) or bypass env vars | Keep gates fail-closed |
| Pre-tool / Shell | No stage-all (`add -A`), forced branch moves, or destructive discards | Protect shared or parallel work |
| Pre-tool / Shell | Secret exfiltration guard | Never print/commit secrets; report name + presence only |
| Pre-tool / Shell | Doc-budget and heavy-job concurrency guards | Prevent context bloat and RAM/CPU thrash |
| Pre-commit | Secret shape & literal defaults | Catch committed credentials before history entry |
| Pre-commit | Staged spec validation & formatting | Enforce spec-first and layout invariants |
| Pre-commit | Context budgets, lockfile pins/release-age, generated drift | Block silent drift early |
| Pre-push | Full spec verify & public-surface leak audit | Verify executable SoT checks and public safety |
| Pre-push | Tracked secret ratchet, boundary/naming lint, scoped tests | Guarantee clean integration before merge |

Maintain a generated enforcement index listing every active guard and hook stage so agents and engineers always know what can refuse them.

## 5. SemVer, Pre-1.0 Zero-Legacy & Release Provenance Lifecycle

| Phase | Tag Pattern | Breaking Changes | Legacy Shims | Scope Rule |
| --- | --- | --- | --- | --- |
| Early dev / alpha / beta | `v0.x`, `v0.x-alpha.N`, `v0.x-beta.N` | Allowed cleanly; record in ADR/spec | **X** — zero compatibility shims or dead flags | Rapid contract refinement |
| Release Candidate (RC) | `v0.x-rc.N` | Clean break only for release-blocking defects; increment/reset `rc` | **X** — zero shims; keep contract clean before GA | **Feature freeze** at `rc.1` (fixes only) |
| General Availability (GA) | `v1.0.0`+ | Major bump only (`v2.0.0`) | **O** — required during announced deprecation window | Strict SemVer (`major.minor.patch`) |

### Release Integrity Checklist

- Immutable version tags: never delete, move, or reuse a pushed tag; ship the next patch for a failed release.
- Owner approval names the exact version or commit being released.
- Cross-platform release artifacts built deterministically where applicable, paired with `SHA256SUMS` and verified via `sha256sum -c`.
- Package registries use OIDC trusted publishing with zero static publish tokens in CI.
- Scoped registry read tokens (for private dependencies) live only inside the specific job/step env on private repositories, never workflow-wide or on public repos.
- `CHANGELOG.md` lives at the root of released packages only; unreleased internal packages rely on git history.
