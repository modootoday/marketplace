---
name: eval-comparison-hygiene
description: Keep a with-versus-without measurement honest when the change is a skill, prompt or agent and the graders are models - hold subject model, judge, grader text, prompt and environment constant across both arms run in the same batch, invalidate old baselines after any grader or prompt edit, keep references independent of the test case, use a judge strong enough to reject a known-bad answer, rerun an unexplained negative verdict once, cap fix rounds and reserve the final run budget. Use when reading, reviewing or planning an eval log, a before-after score or an uplift claim. Not for production monitoring dashboards or for verifying a single subagent report.
metadata:
  tier: open
  level: L3
  domain: agent-workflow
  install: optional
  keywords: [evals, baseline, llm judge, uplift, confound, rubric, reruns, budget, grader]
  verified-runtimes: [claude-code, codex-cli]
---

# Eval comparison hygiene

An uplift number is only as good as the match between its two arms. Most bad results come from a
difference nobody wrote down.

## 1. Hold everything but the treatment constant

Both arms use the same subject model, the same judge, the same grader text, the same prompt and a
clean environment, and run in the same batch. Any edit to a grader, prompt or context paragraph
invalidates earlier baselines: rerun both arms, do not reuse the old baseline. A with-arm on a stronger
model than the baseline measures the model, not the change.

## 2. Keep references independent of the case

Worked examples, fixtures and few-shot text must use a different scenario (other names, facts,
numbers) from the test case. If an example restates the case, a pass measures a memorised answer.
Compare each reference against the prompt, explicitly name every overlapping field or value
(version, counts, labels, names, or numbers) rather than only noting "overlap", rewrite
overlaps with distinct facts, and remeasure. As the reference set grows, keep a held-out case
that no reference was written from.

## 3. Judge and rubric

- Use a judge strong enough to reject a known-bad answer. A small judge that passes the baseline shows no
  effect; confirm it rejects one.
- Split a compound rubric into several graders, each checking one thing, and give the judge the facts
  it needs in the rubric. Never weaken or delete an item to get a pass.
- Judges favour position, length and their own style; swap order where answers are compared and prefer
  a different judge family where you can.

## 4. Reruns, rounds, budget

- An unexplained negative verdict is real evidence that the guidance does not reliably pass the
  original rubric (for example one pass out of two runs on the original rubric) and MUST be counted
  rather than discarded as noise. Give it one rerun before making any change, and record runs per
  arm; one run is a sample, not a rate.
- Cap fix rounds per case (for example two), then report it open and reinforce the skill with
  references or scripts instead of rewording.
- Reserve the final both-arm measurement budget before iterating; sum the cost from every result file
  after each run and stop at the cap.

Budget arithmetic goes in the answer: arms times runs per arm times the price per run, plus the judge
check, plus the reserve, summed against the money left. Show the sum and keep it under the cap. When
there is a result to report, say it as counts with the subject model, the judge, the rubric version and
runs per arm, never as a bare percentage.

## 5. Read transcripts

Read a sample of passes as well as negative verdicts: a pass for the wrong reason is still a defect. Grade the
produced output, not the path, but check that the grader cannot be passed by a shortcut.

## 6. Every answer states these

1. State clearly that the headline uplift claim cannot be reported, and list every confound found in the log with what it invalidates: different subject model between arms, weakened/edited rubric after a baseline (invalidates both before and after -> restore original rubric and rerun both arms), a worked example restating the test-case facts (name the exact overlapping fields such as version, counts, or labels — measures memory -> rewrite with different facts and remeasure), a weak or unchecked judge, one run per arm, and unread replies.
2. Confirm that a rubric item is never weakened to get a pass; restore the original text and rerun both arms.
3. Count every unexplained unmet rerun as evidence of unreliability (not noise to discard), and rerun it once before changing anything.
4. Check that the judge rejects a known-bad reply, and read a sample of actual replies including passes.
5. Lay out the next measurement concretely: both arms on the same subject model, judge, and rubric in the same batch, priced as `arms * runs * price` plus judge checks plus a reserved final both-arm budget, with a fix-round cap, summed under the remaining budget.
6. Specify what can be reported afterwards: counts (never a bare percentage) naming subject model, judge model, rubric version, and runs per arm.

## 7. Report the comparison

State subject, judge, runs per arm, cost, which numbers are valid, which arms must be rerun and why.
Read `references/comparison-audit-example.md` for an audited log.
