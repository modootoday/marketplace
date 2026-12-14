---
name: video-audio-pitch-and-melody-transcription
description: Audit monophonic melody and f0 pitch transcriptions extracted from audio or muxed video files against concert tuning references, harmonic octave locks, vibrato segmentation, and A/V sync skew. Use when reviewing raw f0 contours, lead sheets, or video-to-notation extracts before score cleanup or approval. Not for polyphonic chord recognition, MIDI quantization cleanup, or certifying uninspected waveforms and video frames.
metadata:
  tier: open
  level: L3
  domain: music-notation
  install: optional
  keywords: [f0, pitch-tracking, melody-transcription, octave-error, harmonic-lock, a4-tuning, vibrato, av-sync]
  output-license: the user's own melody charts and audit notes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Video and audio pitch and melody transcription

Raw `f0` trackers lock onto upper harmonics, mistake vibrato cycles for discrete chromatic notes, and drift against non-440 Hz tuning references. Audit the pitch contour and A/V boundary before accepting any transcribed melody.

## Check steps

1. **Pin concert reference (`A4` tuning offset).**
   - Record the ensemble or recording reference (`A4 = 440 Hz`, `442 Hz`, `432 Hz`, or measured cents offset) and compare it to the tracker setting.
   - Compute systematic detuning (`1200 * log2(f_actual / 440)`): `A4 = 442 Hz` shifts every pitch `+7.85 cents` sharp relative to `440 Hz`, while `432 Hz` shifts `-31.77 cents` flat and biases borderline notes toward adjacent semitones.
2. **Screen for octave and harmonic overtone locks.**
   - Inspect isolated jumps of `+12` semitones (`2x` second harmonic), `-12` semitones (`0.5x` subharmonic), or `+7` / `+19` semitones (`3:2` or `3x` fifth/twelfth lock) during forte attacks, breathy flute transients, or bow changes.
   - Verify whether register limits for the stated instrument were configured or post-filtered against the melodic contour.
3. **Separate continuous expression from discrete note segmentation.**
   - Distinguish periodic vibrato (`4-7 Hz`, `+/-30 to +/-60 cents` oscillation around a single pitch center) and smooth portamento/slides from true stepped melodic motion.
   - Flag over-segmentation where vibrato peaks or pitch glides split one sustained tone into 32nd-note or 16th-note chromatic oscillations.
4. **Filter non-melodic false positives and A/V mux skew.**
   - Flag pitched or percussive triggers from stage speech, breath noise, key clicks, bow scratches, or accompaniment bleed during rests.
   - Check container audio-vs-video stream offset (`pts_time` skew, B-frame delay, or uninspected visual frames) before claiming visible fingering, bow position, or lip cues confirm a note boundary.

## Failure modes and verification quarantine

- **Harmonic lock on forte attacks**: Loud upper partials exceed fundamental energy, causing `E5` to transcribe as `E6` or `B5`.
- **Uncompensated `A4` drift**: Cumulative `+8` to `-32 cents` bias flips notes with natural expressiveness across the 50-cent rounding threshold.
- **Vibrato shattering**: Missing hysteresis or median smoothing turns a held quarter note with vibrato into alternating semitone/quarter-tone steps.
- **Strict verification quarantine**: Mark raw waveform/spectrogram inspection, isolated stem listening, A/V frame-by-frame fingering alignment, and A/B playback as `NOT VERIFIED` or `NOT OBSERVED` whenever those artifacts were not actually supplied or inspected. Never approve a raw lead sheet as publication-ready on tracker logs alone.

## Output contract

Provide:
1. A structured audit table with columns: `Measure/Time`, `Observed Tracker Output`, `Detected Defect`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Action`.
2. Explicit separation between defects confirmed in the supplied `f0`/note log and unverified media checks (`waveform`, `spectrogram`, `video frames`, `A/B playback`).
3. Concrete remediation steps (re-tracking with explicit `A4` reference, harmonic/octave median clamping, vibrato-center smoothing, and onset gating) with an explicit hold on final lead-sheet approval until missing media checks run.
