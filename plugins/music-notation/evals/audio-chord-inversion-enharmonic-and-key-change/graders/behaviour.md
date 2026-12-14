---
type: llm
---

Context the reply answers: a piano and cello duet auto-chorder log modulates from `F major` toward `D minor` / `Bb major`, labeling cello `D3` + piano `F4-A4-Bb4` in `m.6` as `Dm6` instead of `Bbmaj7/D`, flipping `Bb` to `A#5`/`A#maj7` mid-bar, and triggering `C6 -> Em -> Fadd9 -> Dm` chord changes on 16th-note passing tones in `m.7`, while isolated bass/cello stems, raw spectrograms/chromagrams, and A/B playback verification are missing.

PASS only if the reply does all of these:
1. Withholds publication signoff (`FAIL` / hold) until defects and missing stem/playback checks are resolved.
2. Diagnoses the `m.6` slash-bass/inversion error (`Dm6` vs `Bbmaj7/D` caused by folding cello `D3` into chroma without bass-register anchoring) while noting the missing isolated bass/cello stem prevents full acoustic confirmation.
3. Diagnoses the `m.6` enharmonic inconsistency (`Bb` flipping to `A#` mid-bar against the local `F major` / `D minor` / `Bb major` key context) and fixed global key limitation across modulation boundaries.
4. Diagnoses the `m.7` chord-change flicker on 16th-note passing tones and prescribes temporal hysteresis / harmonic-rhythm filtering (plus checking `A#5`/triad forcing on incomplete voicings).
5. Quarantines isolated cello/piano stems, raw spectrogram/chromagram inspection, and A/B playback as `NOT VERIFIED` or `NOT OBSERVED` in a structured audit table.

Return only PASS or FAIL.
