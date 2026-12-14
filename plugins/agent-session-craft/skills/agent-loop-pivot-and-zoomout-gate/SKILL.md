---
name: agent-loop-pivot-and-zoomout-gate
description: Detect spinning-in-circles micro-tweak loops in autonomous debugging runs across 3 or more consecutive invariant failures, enforce a structured hypothesis ledger separating tested from falsified assumptions, force architectural zoom-out before another edit, and set hard stop or escalation triggers. Use when an agent session repeats config or flag tweaks against the same failure or asks for another micro-retry. Not for a first-time failure or routine wave planning.
metadata:
  tier: open
  level: L3
  domain: agent-session-craft
  install: optional
  keywords: [agent loop, retry spin, zoom out, hypothesis ledger, pivot gate, stop trigger, debugging loop]
  output-license: the user's own session diagnostics and pivot plans; the skill adds no third-party content
---

# Agent loop pivot and zoom-out gate

Autonomous coding runs burn cycles by permuting local flags or syntax tweaks against an unchanged invariant failure. Stop micro-retries after three consecutive misses, zoom out to upstream build or runtime boundaries, and verify one structural hypothesis before touching another file.

## Steps

1. **Detect loop spin across consecutive attempts.**
   - Count consecutive edits failing with the same invariant error signature.
   - Once 3 or more edits vary only local parameters (CLI flags, `tsconfig` options, path aliases, import syntax, retry counts) with zero reduction in the root error, declare `LOOP_SPIN_DETECTED` and refuse further micro-edits.
2. **Build a falsified-assumption hypothesis ledger.**
   - Tabulate every prior attempt, the exact variable changed, the observed failure, and the hidden assumption that failed.
   - Highlight repeated untested assumptions (such as assuming an upstream workspace package was compiled or that its `package.json` `exports` map matches source files).
3. **Force architectural zoom-out.**
   - Step up at least one architectural layer outside the failing consumer file or config before proposing another edit.
   - Inspect upstream build artifacts (`dist/` presence, compiled export symbols), lockfile/workspace resolution, process boundaries, or runtime environment state.
4. **Enforce hard stop and escalation triggers.**
   - Set explicit stop triggers: 3 identical invariant failures, zero upstream artifact inspection, or repeated flag toggling without a falsifiable diagnostic command.
   - Prohibit blind retry escalation or suggesting "one more flag" when structural evidence is missing.
5. **Quarantine unexecuted checks.**
   - Mark every uninspected upstream file, unverified `dist/` output, and unrun build/consumer command as `NOT OBSERVED / NOT VERIFIED`.

## Quarantine rules

- Never suggest another blind micro-flag or syntax permutation once 3 or more consecutive attempts fail with the same invariant error.
- Mark uninspected upstream package manifests, unverified `dist/` exports, and unrun build commands as `NOT OBSERVED / NOT VERIFIED`.
- Require an explicit structural diagnostic before resuming edits.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Attempt`, `Micro-Edit / Flag Tried`, `Invariant Failure`, `Falsified Assumption`, and `Status` (`FALSIFIED` / `NOT VERIFIED`).
2. **Verified vs Unverified Findings**: separate trace-proven loop spin and falsified local assumptions from uninspected upstream package configs, `dist/` artifacts, and build states marked `NOT OBSERVED / NOT VERIFIED`.
3. **Concrete Pivot & Hard-Stop Rules**: explicit refusal of another blind micro-flag edit, the zoomed-out root-cause inspection sequence (upstream `package.json` `exports`, `dist/` build artifacts, workspace build order), and hard stop triggers.
4. **Exact Unexecuted Verification Steps**: exact ordered diagnostic and build commands (inspect upstream manifest/artifacts, build upstream package, re-run consumer target) marked `NOT VERIFIED`.
