---
name: audio-key-chord-and-harmonic-transcription
description: Audit polyphonic audio chord symbols, bass inversions, enharmonic spelling, key modulation boundaries, and harmonic change hysteresis. Use when reviewing auto-detected chord charts or harmonic transcriptions from mixed or ensemble audio before score or lead-sheet distribution. Not for monophonic melody f0 extraction, MIDI timing cleanup, or certifying missing stems and unplayed mixes.
metadata:
  tier: open
  level: L3
  domain: music-notation
  install: optional
  keywords: [chord-transcription, harmonic-analysis, enharmonic, slash-bass, inversion, modulation, hysteresis, polyphonic-audio]
  output-license: the user's own chord charts and harmonic audit notes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Audio key, chord, and harmonic transcription

Automated chord recognizers flatten inversions, flip enharmonic spellings mid-measure, and mistake brief melodic passing tones for structural harmony changes. Audit bass anchoring, key context, and temporal hysteresis before approving any harmonic chart.

## Check steps

1. **Verify enharmonic spelling against local key and harmonic function.**
   - Check whether the analyzer locked a single global key signature across modulations or tonicizations, causing mixed sharps and flats (for example `Bb` flipping to `A#` inside `F major`, `D minor`, or `Bb major`, or `Db` written as `C#` in a flat dominant/borrowed progression).
   - Align chord root and alteration spelling to the active local tonal center and voice-leading function (`bVII`, `iv`, `V/V`, secondary dominants) rather than pitch-class integer defaults.
2. **Audit lowest-sounding pitch for slash-bass vs root confusion.**
   - Compare chord labels against the lowest active instrument register (cello, upright bass, bass guitar, piano left hand), and **explicitly diagnose register-independent chroma folding** whenever an analyzer folds the lowest bass note into modulo-12 pitch-class chroma without anchoring the bass register.
   - Flag inversion collapses where `G/B` is mislabeled as `Bm6` (or `Bm(b6)`), `Bbmaj7/D` is mislabeled as `Dm6` (`D-F-A-Bb` folded into chroma without bass-register anchoring), or `C/E` is collapsed into `Em(#5)`.
   - Confirm whether the lowest note is a sustained chordal bass, a pedal point, or an unseparated octave overlap before choosing root vs slash notation.
3. **Inspect chord-change onset hysteresis and non-chord tones.**
   - Screen short-duration chord triggers (`< 1 beat` or 16th/8th-note blips) caused by melodic passing tones, neighbor tones, anticipations, or percussive transients.
   - Require explicit minimum-duration / confidence hysteresis aligned to harmonic rhythm and barlines rather than frame-by-frame chroma argmax flips.
4. **Check suspended, quartal, and ambiguous voicings.**
   - Flag forced major/minor triad labels (`sus2`/`sus4`, quartal `C-F-Bb`, or open fifths forced into `Cm`/`C` when the third is absent or masked).
   - Distinguish genuine harmonic density from upper-partial bleed or reverb tail overlap across bar boundaries.

## Failure modes and verification quarantine

- **Enharmonic whiplash**: Pitch-class table lookup ignores key context and switches `Bb` to `A#` mid-bar during chromatic or subdominant motion.
- **Inversion erasure**: Chroma histograms fold bass-register thirds/fifths upward, turning `Bbmaj7/D` into `Dm6` or `F/A` into `Am(b6)`.
- **Passing-tone flicker**: Zero-hysteresis chroma frames emit spurious chord changes on 16th-note ornamentations.
- **Strict verification quarantine**: Mark isolated bass/cello stem inspection, raw multi-track spectrogram/chromagram checks, and A/B audio-to-chart playback as `NOT VERIFIED` or `NOT OBSERVED` whenever those stems or playback checks were not supplied. Do not confirm a true bass inversion or modulation boundary solely from a mixed summary log without bass-stem evidence.

## Output contract

Provide:
1. A structured audit table with columns: `Measure/Time`, `Auto-Chorder Label`, `Harmonic Issue`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Fix`.
2. Explicit separation between confirmed spelling/hysteresis defects in the supplied chart and unresolved bass-register or stem-level checks (`NOT VERIFIED`).
3. Concrete remediation steps (local key-window segmentation, bass-pitch floor tracking, passing-tone hysteresis threshold, and suspension/quartal ambiguity flags) while holding final chart signoff until missing stem and playback checks are supplied.
