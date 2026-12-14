---
name: surgical-diff-and-scope-creep-audit
description: Audit coding-agent pull-request diffs against the requested change boundary to detect unrequested helper extractions, unrelated formatting churn, silent edits to try/catch or retry/timeout/default behavior, unrequested public signature changes, and unexecuted regression checks. Use when reviewing an AI or developer PR diff for blast-radius discipline. Not for authoring new features or approving diffs without test execution evidence.
metadata:
  tier: open
  level: L3
  domain: software-qa
  install: optional
  keywords: [diff audit, scope creep, surgical diff, silent fallback, timeout drift, signature change, regression test]
  output-license: the user's own diff reviews and patch notes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Surgical diff and scope creep audit

Coding-agent diffs frequently bundle unrelated refactors, formatting churn, and silent error-handling or timeout changes alongside a narrow bug fix. Enforce strict boundary isolation against the stated task and mark unrun regression suites as `NOT VERIFIED`.

## Steps

1. **Pin the authorized change boundary.**
   - Restate the exact requested bug fix or requirement, target symbol(s), and allowed files before inspecting individual hunks.
   - Treat every file or symbol outside that boundary as out-of-scope unless strictly required by a verified caller or compiler constraint.
2. **Classify every hunk against scope.**
   - Flag unrelated import reordering, unused imports, comment/whitespace formatting churn, speculative helper extractions, or new utility files.
   - Flag unrequested public function, method, or option signature changes that alter caller contracts.
3. **Audit silent resilience and behavior mutations.**
   - Inspect every diff touching `try/catch`, fallback return values, error logging/swallowing, retry counts, backoff delays, timeout thresholds, or default parameters.
   - Flag widened `catch` blocks that suppress domain or validation errors (such as `ValidationError`) instead of rethrowing, and flag silent timeout or retry reductions that alter failure semantics.
4. **Trace caller and contract impact.**
   - Check whether altered error paths, extracted helpers, or changed defaults break callers relying on prior exceptions or timing guarantees.
   - Confirm whether the core requested fix itself still handles the edge case without the extra scope.
5. **Quarantine unexecuted verification.**
   - Treat missing unit, typecheck, or regression test output as `NOT OBSERVED / NOT VERIFIED`.
   - Never infer runtime correctness or backward compatibility from diff inspection alone.

## Quarantine rules

- Never approve unexecuted unit, integration, or regression suites; mark every unrun suite `NOT OBSERVED / NOT VERIFIED`.
- Keep diff-proven hunks strictly separate from runtime caller impacts that depend on unshown call sites.
- Reject unrequested refactors, import churn, or silent resilience edits regardless of how clean the helper looks.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Hunk / Location`, `Change Observed`, `Scope Class` (`IN_SCOPE` / `SCOPE_CREEP` / `SILENT_BEHAVIOR_CHANGE`), `Risk`, and `Required Action` (`KEEP` / `REVERT` / `VERIFY`).
2. **Verified vs Unverified Findings**: separate diff-proven scope violations and behavior mutations (quoting exact lines) from unverified runtime caller behavior and missing test results marked `NOT OBSERVED / NOT VERIFIED`.
3. **Concrete Fixes**: exact minimal surgical patch keeping only the requested fix, restoring original `try/catch`, timeout/default values, imports, and signatures, and removing unrequested extractions.
4. **Exact Unexecuted Verification Steps**: exact test runner commands and targeted edge-case assertions (happy path, boundary input, error rethrow path) required before merge, marked `NOT VERIFIED`.
