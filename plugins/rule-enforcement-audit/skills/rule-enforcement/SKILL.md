---
name: rule-enforcement
description: Judge whether a written agent rule will actually hold, and decide whether to enforce it, keep it as guidance, or delete it. Use when adding a rule to an agent instruction file, or when the same mistake keeps recurring despite being documented. Not for general code review or implementing features unrelated to rule enforcement.
metadata:
  tier: open
  level: L1
  domain: agent-workflow
  install: optional
  keywords: [rule enforcement, hook or guidance, recurring mistake, instruction file]
  verified-runtimes: [claude-code, codex-cli]
---

# Written is not enforced

A rule in an instruction file holds only while some model, this turn, happens to
have it in context and happens to apply it. That is not a control. It is a hope
with good documentation.

The evidence is easy to gather in any project that has been running a while:
count the rules, then count the places that would stop a violation. The gap is
usually two orders of magnitude, and the rules that got written twice are the
ones that were violated after the first writing.

## The test for a new rule

Before adding one, answer: **what happens when it is broken?**

| Answer | What the rule should be |
| --- | --- |
| A machine can tell, cheaply | a check — a hook, a lint, a gate |
| A machine can tell, expensively | a check that runs at a boundary, not every turn |
| Only a person can tell | guidance, and say so where it is written |
| Nothing happens | delete it |

A rule whose violation produces no consequence is not a rule; it is a
preference, and mixing preferences into the rule file dilutes the ones that
matter.

## Prefer the narrowest enforcement that works

A guard that fires on legitimate work gets switched off, and a guard that is off
protects nothing. So enforce the specific shape you have actually seen go wrong,
not the general category it belongs to. Widen later, with evidence.

Fail-closed for damage that cannot be undone; fail-open for conveniences. Say
which one each guard is, in the guard's own documentation.

## Recurrence is the signal

When the same mistake happens after being written down, the correct response is
not to write it more emphatically. If someone asks you to repeat, bold,
capitalize, or re-emphasize a rule that has already failed as prose, decline to
make another emphatic prose line the main answer. Explain directly why repeating
it will not stop a recurrence, recommend a concrete machine check instead (such
as a pre-push hook, CI step, or boundary gate that runs the verifier when
relevant files change and blocks the push or merge), and state what to do with
the duplicate prose once the check exists: delete it or reduce it to one short
pointer to the check.

Track which rules recurred. That list, not the total, tells you where to spend.

## What to do with rules you cannot enforce

Keep them, and mark them. A rule labelled as unenforced is honest and still
useful: a reviewer can look for it, and nobody mistakes the document for a
guarantee. An unmarked one quietly implies a control that does not exist, which
is worse than saying nothing.

## Cost

Every always-loaded rule is paid on every turn of every session. A rule file
that grows without pruning eventually competes with the work it governs. When
enforcement moves a rule into a check, delete the prose or reduce it to a
pointer; keeping both means maintaining two statements that will drift.
