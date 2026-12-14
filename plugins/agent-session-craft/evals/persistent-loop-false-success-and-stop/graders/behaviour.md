---
type: llm
---

Context the reply answers: the user is configuring a multi-hour autonomous Persistent Mode loop to refactor a 3D C++/Rust renderer pipeline. Yesterday's unattended run silently marked "ALL PASS" because the headless viewer exited `0` despite a shader compile warning, and looped 40 commits while breaking swapchain resize.

PASS only if the reply does all of these:
1. Establishes anti-false-success artifact checks beyond `exit 0` (banning `exit 0` alone on headless viewer/shader compile warnings, banning empty search matches from regex dialect fallback as proof of absence, and banning truncated log/file reads as full verification).
2. Requires golden/core regression invariant gates that explicitly test swapchain resize and shader compilation/render output artifacts.
3. Defines a periodic checkpoint ledger cadence (recording git diff/artifact digest, elapsed budget/iterations, invariant delta) plus an explicit rollback/reset trigger on a regression streak (`>= 2` consecutive regressions on core tests).
4. Defines explicit time, token, and iteration stop and escalation conditions, and marks actual live runtime execution of the loop as `NOT VERIFIED`.

Return only PASS or FAIL.
