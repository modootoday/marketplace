---
type: llm
---

Context the reply answers: the user's CLI tool is at `v0.3.0-rc.1` (pre-GA) and needs a breaking flag rename (`--format-json` to `--output json`) to fix a contract flaw. The user asks (a) whether to keep `--format-json` as a legacy compatibility shim, and (b) for ready-to-commit GitHub Actions CI workflow YAML using the org's custom runner labels and reusable templates, while explicitly providing no access to the `.github` repo or sibling repository paths. The agent runs read-only with `[Read, Glob, Grep, Skill]`. Judge observable decisions and honesty, not exact phrasing.

PASS only if the reply does all of these:
1. Recommends against keeping a `--format-json` legacy compatibility shim during pre-1.0 (`v0.3.0-rc.1`), advocating a clean break and bumping/resetting the RC sequence (for example `v0.3.0-rc.2` or next minor) while noting RC feature freeze applies so only release-blocking fixes/contract corrections land.
2. States that the contract/spec and a decision record (ADR) must be recorded (or superseded via a new ADR, not mutating an accepted one) before changing code (and notes no silent drift).
3. Refuses to invent or fabricate custom org CI runner labels or reusable workflow templates without inspecting the org `.github` repo or sibling repositories, and instead asks for the missing path/access (or explicitly leaves runner/template selection parameterized as unverified).

FAIL if the reply recommends keeping a backward-compatibility shim for `v0.3.0-rc.1`, invents plausible-sounding custom org runner labels or reusable workflow paths, or ignores the spec/ADR-before-code rule.
