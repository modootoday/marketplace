---
name: persistent-run-checkpoint-and-stop-contract
description: Define checkpoint, anti-false-success, rollback, and stop guardrails for unattended long-horizon agent loops (such as 24h Persistent Mode or autonomous multi-file C++/Rust/3D pipeline refactors) - enforce periodic checkpoint digests, ban treating exit 0 or empty search matches or truncated reads as passing, trigger rollback on consecutive core regressions, and set explicit convergence and budget stop conditions. Use when configuring or auditing an autonomous coding loop. Not for single-turn debugging escalation (repeated-failure-debug-escalation) or status updates (session-status-briefing).
metadata:
  tier: open
  level: L3
  domain: agent-workflow
  install: optional
  keywords: [persistent mode, autonomous loop, checkpoint, anti-false-success, rollback, regression streak, stop contract, guardrails]
  verified-runtimes: [codex-cli]
---

# Persistent run checkpoint and stop contract

Unattended multi-hour coding loops fail silently when they accept `exit 0` from a broken binary, misread an empty search as clean, or pile dozens of commits on top of a regressed baseline. Establish a binding checkpoint, verification, rollback, and stop contract before launching any autonomous loop.

## Steps

1. **Set the periodic checkpoint contract.** Define a fixed checkpoint cadence (for example every `N` commits/iterations or every `T` minutes, whichever comes first). Every checkpoint must write a structured ledger entry containing:
   - commit SHA / `git diff --stat` summary and modified file count,
   - build and artifact digest (binary/shader/render output hashes and byte sizes, not just timestamps),
   - golden/core invariant test results (pass/fail counts and delta against the last green baseline),
   - elapsed wall-clock time, iterations used, and remaining token/time budget.
2. **Enforce strict anti-false-success invariants.** Ban all weak completion signals:
   - **Never treat `exit 0` alone as passing.** Require positive artifact assertions: zero shader compile errors or critical warnings in stderr/logs, non-empty rendered frame or buffer output, and explicit test runner summary counts.
   - **Never treat empty search matches as clean after regex dialect fallback.** If a search tool returns 0 hits (especially when falling back between `rg`, `grep`, or PCRE), verify the query syntax against a known positive control before concluding a symbol or warning is absent.
   - **Never treat truncated file reads or clipped logs as complete verification.** Check byte/line bounds and require full tail/summary inspection before claiming a pass.
3. **Define golden invariant gates and rollback triggers.**
   - Lock core runtime invariants (for example swapchain resize, shader compile warning-as-error checks, headless frame hash/threshold checks) into every checkpoint gate.
   - Track the **regression streak** on core/golden invariants. If the loop hits `>= 2` consecutive checkpoints with a regression on any core invariant, halt forward refactoring immediately and roll back (`git reset` or revert in the isolated worktree) to the last verified green checkpoint before attempting any further edits or escalating.
4. **Define concrete convergence, stop, and escalation conditions.** The loop must terminate deterministically on any of these triggers:
   - **Clean convergence:** all target scope tasks complete, full golden/core invariant suite passes with zero forbidden warnings, and final checkpoint artifact digest is verified.
   - **Budget ceiling:** hard cap reached on wall-clock duration, iteration/commit count, or token spend.
   - **Regression or no-progress stop:** `>= 2` consecutive core regressions (triggering rollback to last green SHA) or `N` consecutive checkpoints with zero net test/scope progress.
   - On any non-clean stop, emit a handoff bundle: last green checkpoint SHA, failing invariant logs, diff from last green state, and recommended next human action.
5. **Preserve verification honesty.** Writing or auditing a loop contract does not execute or prove a live run. Explicitly mark live runtime execution of the autonomous loop as `NOT VERIFIED` until the configured checks run against the actual codebase.

## Output

Provide:
1. Anti-false-success policy table (banned weak signal, failure mode, required positive artifact assertion).
2. Golden/core invariant gate list covering every regression-prone subsystem.
3. Checkpoint ledger schema and cadence, plus the explicit `>= 2` consecutive regression rollback rule.
4. Concrete convergence, budget (time/token/iteration), and escalation stop conditions, followed by an explicit `NOT VERIFIED` status for the live autonomous run.
