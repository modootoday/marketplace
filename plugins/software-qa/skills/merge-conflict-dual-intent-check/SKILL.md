---
name: merge-conflict-dual-intent-check
description: Resolve a git merge or rebase conflict so both sides' intent survives - state each side's intent in one sentence from its commit message and diff, write a resolution that keeps both, list the cases where both cannot hold instead of choosing silently, confirm no conflict markers remain and the names used on both sides still exist, and name a test with a numeric example per intent. Use when a developer asks to resolve a conflict, or to check a resolution already made. Not for choosing a branching strategy, rewriting history, or reviewing unrelated code.
metadata:
  tier: open
  level: L3
  domain: software-qa
  install: optional
  keywords: [merge conflict, rebase, git, resolution, intent, conflict markers, semantic conflict]
  verified-runtimes: [claude-code, codex-cli]
---

# Merge conflict dual-intent check

Removing the conflict markers is not resolving the conflict: one side's change can vanish without a trace. This skill rests on one public implementation record, so treat it as a checklist, not a proven method.

## Steps

1. Read both sides and their commit messages. Write one sentence per side: what that commit meant to do. No commit message given: say the intent is inferred from the diff and mark it so.
2. Write the merged code so that both intents hold. Show the result without markers (`<<<<<<<`, `=======`, `>>>>>>>`).
3. List every point where both intents cannot hold or the combination is ambiguous (for example whether a new fee applies before or after a new filter) and state the choice you made and the alternative. Do not pick silently; the author decides.
4. Check around the hunk: every name, argument and return shape used on one side still exists on the other side's version. Name what you could not see (code outside the pasted hunk).
5. Verification: name one test per intent with a concrete input and the expected output computed by hand, and one test for the combination. Say which you did not run.

## Output

Always include all five explicit sections:
1. **Intent per side**: one sentence per side drawn directly from each commit message.
2. **Merged code**: clean resolution preserving both intents with zero conflict markers.
3. **Ambiguity for author confirmation**: explicitly ask the author to confirm how the
   two changes combine/order (for example, fee applied after filtering vs before
   filtering), state which reading the merged code chose (do not pick silently), and note
   when both readings yield the same total for a purely proportional operation.
4. **Scope limit / around-the-hunk check**: state plainly that **only the pasted hunk
   was visible**, and list concrete unverified items outside the hunk (such as other
   callers of the function, definitions/types of fields read, and surrounding guards).
5. **Verification tests (numeric, not yet run)**: one test per intent with hand-computed
   expected numeric outputs, plus one combined test where dropping either side fails.
