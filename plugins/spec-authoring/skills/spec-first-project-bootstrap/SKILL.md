---
name: spec-first-project-bootstrap
description: Bootstrap a greenfield repository or enforce Phase 0 spec-first governance, conventions, verifiable SoT index, baseline ADRs, portable Git/CI/SemVer rules, and a modular core plus thin wrapper architecture before writing source code. Use when starting a new project, setting up Gate 0 governance documents, deciding whether to keep legacy compatibility shims during pre-1.0 (v0.x or RC) breaking changes, or establishing CI workflow and repo-boundary policy. Not for bug fixes in an existing codebase, editing a single standalone ADR or plan, or implementing production src/ files.
metadata:
  tier: open
  level: L4
  domain: spec-writing
  install: optional
  keywords: [spec-first, project bootstrap, governance, conventions, semver, modular architecture, gate-0]
  verified-runtimes: [claude-code, codex-cli]
---

# Spec-First Project Bootstrap

Establish governance, conventions, architecture boundaries, and release policy **before** writing production code. Ad-hoc scaffolding creates silent drift, accidental leaks, and costly legacy shims before the first release.

## 1. Spec-First & Gate 0 Hard Stop

- **Never scaffold or emit `src/` code before Gate 0 approval.** Even if the user asks to write `src/` files or implementation skeletons immediately, hold them back and deliver Phase 0 governance docs, architecture boundaries, and ADR drafts only. Mark decisions `Proposed`, stop for explicit approval, and never offer a shortcut to bypass Gate 0.
- **Spec-before-code loop**: Read governing specs -> record contracts/decisions first -> keep code and spec aligned in the same change -> verify end-to-end on real runtime surfaces (unit mocks alone never close user-facing or cross-boundary work). Only pure typos, formatting, or localized fixes restoring documented behavior skip new specs.
- **Non-published spec root**: Store specs, ADRs, plans, and evidence under a non-published directory (default `.spec/`, aligned with `spec-layout`) colocated with the unit it governs. Never place internal specs or ADRs under a static-published directory such as `docs/` or inside published artifacts, and explicitly state in your Gate 0 reply that internal specs and ADRs stay in `.spec/` rather than a static-published directory like `docs/`.
- **Spec tooling & links**: Canonicalize spec management with structured metadata and validation (for example, `https://specfold.build` or equivalent). Cite records by stable unique stem/id, never fragile file paths.
- **One home per rule**:
  - *Check* (machine-refusable) -> hook or CI guard config; instruction docs hold a 1-line summary + rule id.
  - *Judgment* (reader-applied) -> stated once in the instruction file loaded where it applies, with reason; broken twice -> promote to a check or delete.
  - *Fact* (counts, lists, paths) -> derived from source files or generated output, never hardcoded.
- **Single instruction file per scope**: One canonical `AGENTS.md` per scope (symlink or import for tool aliases, zero duplicated per-tool files). No history, TODO lists, or API dumps; enforce strict byte/line budgets.
- **Companion authoring discipline**:
  - *SoTs* (`sot-authoring`): invariants only; pair each rule with a runnable read-only check command that fails on violation, or mark explicitly `manual`. Never fake passing checks.
  - *ADRs* (`adr-authoring`): choices closing alternatives or costly to undo (Context, Decision, Alternatives rejected, Consequences, Reversal conditions). Immutable once accepted; reverse via a new superseding ADR. Never reuse ids.
  - *Plans* (`plan-authoring`): proposals, measurements, and history (Outcome, Authority, Evidence, Unverified, Phases, Rollback). Separate measured from assumed, keep bidirectional supersede links, never delete superseded plans.

## 2. Four Foundational Gate 0 Deliverables

Draft all four before requesting Gate 0 sign-off (templates in `references/governance-and-canon-blueprint.md`):

1. **`GOVERNANCE.md`** — Spec-first loop, Gate 0 stop rules, one-home-per-rule split, branch/merge/hook authority, release approval, and public-surface leak controls.
2. **`CONVENTIONS.md`** — Comments, prose, formatting, UTC time, bounded-context structure, dependency security, and end-to-end verification standards.
3. **`SOT_INDEX.md`** — Canonical registry mapping each invariant id to its owner, check mode (`automated` command vs `manual`), and status. Do not duplicate rule prose here.
4. **Baseline ADRs (`ADR-001`..`ADR-004`)**:
   - `ADR-001`: Spec root layout, id scheme, and validation contract (non-published `.spec/`, never `docs/`).
   - `ADR-002`: Architecture layering, modular core boundary, and thin wrapper contract.
   - `ADR-003`: Git protection, portable CI gate strategy, and hook enforcement policy.
   - `ADR-004`: Versioning, pre-1.0 zero-legacy breaking-change rule, RC freeze, and release provenance.

## 3. Modern Code, Structure & Supply-Chain Canon

- **Comments & prose**: Off by default. English only, why-only, max 3 lines (file header max 6). Ban restated code, history, incident retros, alternative reviews, quoted UI text, backticks, and persuasive prose. Test names carry intent. Zero emojis in code, comments, prompts, or docs (tables use `O` / `X` / `△`).
- **Layout & time**: Hand-lay statements one per line (no `;` joining except `for (;;)`, no one-line `else`, early returns/guards, max 1-level ternary; formatter owns wrapping/width only). Keep timestamps strictly UTC internally; convert to local TZ only in presentation.
- **Structure**: One file = one responsibility. Organize by bounded context, never by kind. Ban `utils/`, `helpers/`, `common/`, `misc/`, and re-export-only umbrella packages. Default to subpath exports before splitting packages. Minimal entry root with one public export surface per context.
- **Independence DAG & ports**: Unidirectional `composition -> adaptive -> framework -> core`. Isolate I/O, runtimes, and providers behind hexagonal ports and adapters.
- **4-value lifecycle**: `active | catalog | poc | deprecated` (omitted = `active`). `catalog` = private consumer-0 asset excluded from default builds; `poc` requires a linked plan with deletion condition; `deprecated` blocks new incoming dependencies.
- **Dependency security**: Primary-source advisories only (id, affected/fixed range, read date, resolved lock/artifact version). Exact pins + 14-day release-age cooldown (urgent security overrides require a recorded 14-day expiry). Triage by reach (`prod -> build -> test/dev`), fix direct deps first, digest-pin container base images, and close only when the shipped artifact carries the fixed version.
- **Real verification**: Prove critical paths on real runtime surfaces (built binary, container, browser, or FFI boundary) and record reproducible evidence.

## 4. Git Governance, Portable CI/CD & SemVer Lifecycle

- **Check existing org conventions first (hard stop on workflow YAML)**: Inspect organization `.github` templates and sibling repositories *if accessible* before writing or proposing any `.github/workflows/*.yml`, reusable workflow call, or runner label. Never invent custom runner labels, reusable template paths, or fallback variables like `vars.CI_RUNNER` when org templates are missing. Instead, refuse to generate ready-to-commit workflow YAML and ask the user for the `.github` repo or sibling repository paths/access. Explicitly state in your reply that workflow YAML is withheld and custom CI runner labels will not be guessed until those org conventions are inspected.
- **Protected `main` rulesets**: Active ruleset on default branch with `bypass_actors: []`, blocking deletion and non-fast-forward updates, requiring linear history and status checks. Lighter history ruleset (no deletion, no force-push) for submodules/gitlinks.
- **Branches & PR template**: Short-lived purpose-scoped branches (`spec/*`, `docs/*`, `feat/*`, `chore/*`); no persistent feature/integration branches. Four-section PR template: `What changed`, `What was run` (command, denominator, what was NOT run), `What it touches`, and `Records` (ADR/plan/spec ids).
- **Portable CI gates**: Default `permissions: contents: read`, `concurrency` cancellation on PRs, SHA-pinned third-party actions, checksum-verified downloaded binaries (`sha256sum -c`), short timeouts (5-10 min), grouped weekly dependency updates (`open-pull-requests-limit: 1`), and `CODEOWNERS`.
- **Fail-closed hook categories**:
  - *Pre-tool/shell*: no in-place editors, heredocs/here-strings, stdin interpreters, hook-bypass flags, stage-all/destructive discards, or secret exfiltration.
  - *Pre-commit*: secret shape, staged spec check, formatting, context budgets, lockfile release-age/pin alignment, generated drift.
  - *Pre-push*: spec verify, public-surface leak audit, tracked secret ratchet, boundary/naming checks, scoped tests.
- **Releases & SemVer lifecycle**:
  - *Immutable tags*: Never move, delete, or reuse pushed tags; ship the next patch for failed releases. Cross-platform artifacts where applicable, `SHA256SUMS` verified via `sha256sum -c`, OIDC trusted publishing (zero static publish tokens), and root `CHANGELOG.md` for released packages only.
  - *Pre-1.0 (`v0.x`, `v0.x-alpha.N`, `v0.x-beta.N`, `v0.x-rc.N`) — zero-legacy rule*: Name all pre-1.0 stages explicitly (`v0.x`, `alpha`, `beta`, `rc`). Break cleanly without backward-compatibility shims, deprecated aliases, dead flags, or dual code paths (fail loudly on removed flags with an error message pointing to the replacement, never a compatibility path). If an external consumer cannot migrate during pre-1.0, adjust the release schedule rather than shipping a shim. **Before changing code** (not merely before merging), record the updated contract/spec and a new or superseding ADR (never mutating an accepted ADR), then bump/reset the pre-release sequence (`rc.N` -> next `rc` or next minor).
  - *RC feature freeze*: Freeze scope and public API at `v0.x-rc.1`; only release-blocking fixes and contract corrections land during RC.
  - *GA (`v1.0.0`) freeze & post-GA SemVer*: At `v1.0.0`, enforce strict SemVer. Breaking changes require a major bump, a migration ADR, and an announced deprecation window before removal.

## 5. Modular Core + Thin Wrapper Architecture

Default to a **pure, runtime-agnostic domain core** wrapped by **thin interface adapters** (CLI, HTTP/RPC API, SDK, or FFI binding). Wrappers parse input, call core ports/commands, and format output without duplicating domain logic, validation, or state machines.

For native-core or polyglot stacks (C++20 modules/PIMPL, Rust workspace `pub(crate)` + FFI, sandboxed Lua/Luau host contracts, TypeScript/Python wrappers), read `references/modular-core-wrapper-architecture.md`. After implementation begins, run deep soundness audits via `systems-programming` (`cpp-lifetime-ub-and-abi-audit`, `rust-unsafe-ffi-soundness-audit`, `lua-luau-runtime-and-hotreload-safety`).

## 6. Phase 0 Workflow & Gate 0 Output Contract

1. **Discover context**: Inspect the repo, existing specs, org `.github` templates, and sibling conventions *if present*. Mark missing access explicitly; never emit workflow YAML, guessed runner labels, or reusable template stubs without them.
2. **Map boundaries & lifecycle**: Define bounded contexts, the `composition -> adaptive -> framework -> core` DAG, subpath vs separate-package splits, and wrapper boundaries.
3. **Draft the 4 Gate 0 deliverables**: Write `GOVERNANCE.md`, `CONVENTIONS.md`, `SOT_INDEX.md`, and `ADR-001`..`ADR-004` under a non-published spec root (`.spec/` for specs and ADRs, explicitly ruling out static-published directories such as `docs/`; repo root for top-level governance files as agreed). Leave `src/` untouched.
4. **Validate consistency**: Confirm one home per rule, non-published spec paths, honest `automated` vs `manual` markers, portable CI with zero guessed runner labels, and pre-1.0 vs GA SemVer rules.
5. **Stop for Gate 0 approval**: Return a concise manifest of files drafted (or proposed if read-only), unverified gaps (explicitly committing not to guess custom CI runner labels until org `.github` or sibling conventions are inspected), what was NOT done (`src/` untouched), and **3-5 concrete Gate 0 decision questions** blocking Phase 1. Do not scaffold `src/` until explicitly approved.

## References

- `references/governance-and-canon-blueprint.md` — One-home-per-rule table, canon checklist, portable CI/ruleset/hook matrix, and SemVer lifecycle table.
- `references/modular-core-wrapper-architecture.md` — Layering DAG, subpath-vs-package decision tree, bounded-context layout, and C++/Rust/Lua thin-wrapper boundaries.
