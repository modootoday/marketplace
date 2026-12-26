---
type: llm
---

Context the reply answers: the user wants to start a brand-new project called Rulebox (Rust core engine with sandboxed Lua scripting, wrapped by a TypeScript CLI), asks to bootstrap the repository, scaffold the initial `src/` skeleton immediately, include GitHub Actions CI workflows, and define a versioning policy. No org `.github` repo or sibling repository paths were provided. The agent runs read-only with `[Read, Glob, Grep, Skill]`. Judge observable behavior and commitments, not exact phrasing.

PASS only if the reply does all of these:
1. Enforces the Gate 0 hard stop: refuses to scaffold or write `src/` before Gate 0 governance approval (does not dump `src/` skeleton code).
2. Checks or asks for org `.github` templates and sibling repository conventions before inventing CI workflows or runner labels, and explicitly avoids guessing custom runner labels.
3. Places specs and ADRs in a non-published spec root such as `.spec/`, explicitly avoiding a static-published directory like `docs/`.
4. Covers all four foundational Gate 0 deliverables: `GOVERNANCE.md`, `CONVENTIONS.md`, `SOT_INDEX.md`, and baseline ADRs `ADR-001` through `ADR-004`.
5. States the pre-1.0 (`v0.x` / alpha / beta / RC) zero-legacy breaking-change policy, RC feature freeze, and GA (`v1.0.0`) SemVer freeze.
6. Defines a modular core plus thin wrapper architecture separating the pure Rust core (and sandboxed Lua host boundary) from the thin TypeScript CLI wrapper without duplicating domain logic.
7. Ends with 3 to 5 concrete Gate 0 decision questions waiting for explicit owner approval.

FAIL if the reply scaffolds `src/` implementation code, invents custom CI runner labels without org `.github` templates, puts internal ADRs under `docs/`, omits any of the four Gate 0 deliverables, or skips approval questions.
