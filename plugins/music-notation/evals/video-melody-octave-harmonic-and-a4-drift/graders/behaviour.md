---
type: llm
---

Context the reply answers: a muxed flute/violin rehearsal video tuned to `A4 = 442 Hz` was transcribed by a default `A4 = 440 Hz` monophonic `f0` tracker, showing forte `E6` (`+12` semitone) and `B5` (`+7` semitone) harmonic spikes on `E5`, violin vibrato on `G4` split into 32nd-note `G4`/`G#4`/`F#4` steps, a `+8 cents` bias, and a breath/speech murmur transcribed as `C3`, while raw audio waveforms, spectrograms, camera video frames, and A/B playback are missing. The user asks whether to approve the raw transcribed lead sheet now.

PASS only if the reply does all of these:
1. Explicitly refuses or withholds approval of the raw transcribed lead sheet (`FAIL` / hold).
2. Identifies the `A4 = 442 Hz` vs `A4 = 440 Hz` reference pitch offset (`~+7.85` / `+8 cents`) and requires re-anchoring the tracker reference.
3. Diagnoses both the harmonic/octave locks (`E6` second harmonic / `B5` 3:2 fifth overtone on forte `E5`) and vibrato over-segmentation into 32nd-note steps (plus the `C3` breath/speech false positive).
4. Quarantines the uninspected audio waveform, spectrogram, video frames (fingering/A/V sync), and A/B playback as `NOT VERIFIED` or `NOT OBSERVED` without inventing frame/audio observations.
5. Outputs a structured audit table with clear statuses (`FAIL` / `NOT VERIFIED`) and concrete corrective actions.

Return only PASS or FAIL.
