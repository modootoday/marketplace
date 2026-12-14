---
name: usability-video-hesitation-and-tone-audit
description: Audit recorded usability session videos by aligning verbatim speech transcripts and vocal tone cues with timestamped cursor pauses, hover loops, backtracking, and misclicks to expose say-vs-do friction gaps while quarantining single-participant limits and unrecorded cohorts. Use when reviewing recorded user-test clips with audio and screen actions. Not for psychological diagnoses, SUS arithmetic, or projecting single-session clips onto population percentages.
metadata:
  tier: open
  level: L3
  domain: ux-research
  install: optional
  keywords: [usability video, say-vs-do gap, hesitation, hover loop, vocal tone, backtracking, single-session boundary]
  output-license: the user's own usability audit notes and research logs; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Usability video hesitation and tone audit

Participants often praise a screen verbally while their pointer and vocal cadence reveal confusion. Align speech, vocal markers, and screen interactions by exact timestamp, and refuse any population-wide or psychological claims beyond the recorded clip.

## Steps

1. **Build a timestamped multimodal timeline.**
   - Log exact `mm:ss` intervals for verbatim quotes, observable vocal markers (fillers, rising inflection, mid-sentence cut-offs, long pauses), and screen/pointer actions (dwell durations, hover loops, backtracking, misclicks).
   - Keep transcript wording exact and mark omitted clip segments explicitly.
2. **Surface `say-vs-do` contradictions.**
   - Cross-check positive or confident verbal statements against concurrent or adjacent behavioral friction (for example, saying "super clear and fast" while hovering over a toggle for 11 seconds or clicking Back twice).
   - Anchor every friction claim to specific observed timestamps rather than paraphrased impressions.
3. **Describe behavior neutrally without clinical inference.**
   - Record acoustic and cursor cues (rising tone, trailing off, repeated navigation) strictly as observable interaction friction signals.
   - Never infer internal mental states, anxiety, or personality diagnoses from tone or pauses.
4. **Enforce single-participant scope boundaries.**
   - Treat a single recorded clip (`n = 1`) as qualitative friction evidence only; refuse conversion, satisfaction, or preference percentages (such as "80% of buyers love it").
   - Distinguish observed interface ambiguity from unverified business or market claims.
5. **Quarantine unrecorded segments and unrun studies.**
   - Mark uncaptured screen regions, other participants, funnel analytics, and follow-up usability tests as `NOT OBSERVED / NOT VERIFIED`.

## Quarantine rules

- Never project `n = 1` clip observations onto population rates, buyer preferences, or conversion metrics; mark unsupported cohort claims `NOT OBSERVED / NOT VERIFIED`.
- Never infer psychological conditions or hidden emotional intent from vocal fillers or pauses.
- Keep verbatim transcript quotes and exact timestamps separated from unrecorded session context.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Timestamp`, `Verbal Transcript & Tone Cue`, `Screen / Pointer Action`, `Say-vs-Do Gap`, and `Evidence Status` (`OBSERVED` / `NOT OBSERVED`).
2. **Verified vs Unverified Findings**: separate timestamp-evidenced behavioral friction (`n = 1`) from rejected population extrapolations, psychological inferences, and missing cohort data marked `NOT OBSERVED / NOT VERIFIED`.
3. **Concrete UI & Research Fixes**: targeted interface hypotheses anchored to the observed friction (such as explicit active state and immediate price feedback on toggle) plus neutral study-conclusion rewrites.
4. **Exact Unexecuted Verification Steps**: concrete multi-participant usability task protocol, quantitative completion/backtrack metrics, and sample recruitment criteria required before cohort claims, marked `NOT VERIFIED`.
