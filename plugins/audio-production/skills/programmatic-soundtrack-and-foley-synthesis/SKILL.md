---
name: programmatic-soundtrack-and-foley-synthesis
description: Self-contained audit and synthesis for procedural WebAudio, Python DSP, Strudel, SuperCollider, and MIDI soundtrack or Foley generator code without external WAV, ffmpeg, or DAW stems. Enforces sample-accurate BPM frame locking, loop-seam zero-crossing/crossfade guards, pre-PCM16 true-peak/LUFS headroom, and narrator TTS EQ pocket carving inside generator code. Use when auditing or authoring procedural soundtrack/Foley generator scripts for sample-count drift, loop-boundary DC clicks, PCM16 clipping, vocal frequency masking, or unverified render checks. Not for mixing pre-recorded spoken-audio files, ffmpeg post-processing, or DAW podcasts without generator code.
metadata:
  tier: open
  level: L3
  domain: audio-production
  install: optional
  keywords: [webaudio, python dsp, supercollider, strudel, midi, procedural audio, foley, zero-crossing, true peak, lufs]
  output-license: "the user's own synthesized audio and DSP code; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Programmatic Soundtrack and Foley Synthesis

Code-generated soundtracks and Foley fail in production when float timer drift breaks bar alignment, arbitrary buffer slices create DC clicks at loop boundaries, unguarded summing clips integer PCM exports, or synth leads mask voiceover frequencies.

## Steps

1. Lock sample-accurate bar, beat, and BPM duration:
   - Compute exact frame counts from sample rate and musical time (`exact_samples = round(bars * beats_per_bar * 60.0 / bpm * sample_rate)`), never approximate wall-clock `sleep()`, `setTimeout`, or truncated float slices.
   - Verify rendered buffer length matches `exact_samples` to the frame (`len(buf) == exact_samples`) so multi-bar loops never drift out of phase over long playback.
2. Enforce loop-seam zero-crossing and crossfade guards:
   - Align periodic oscillator phases to complete integer cycles at the loop boundary (`f * duration` is an integer, or wrap phase cleanly) and slice at verified zero-crossings (`sample[0] == 0` with matching slope sign `sample[1] - sample[0]`).
   - Apply a short raised-cosine or equal-power tail-to-head overlap crossfade (`5-20 ms`) when non-periodic noise, reverb tails, or Foley transients cross the seam so loop wrap never emits a DC step or audible pop.
3. Enforce true-peak headroom and LUFS normalization before quantization:
   - Sum and normalize in floating-point (`float32` / `float64`) before converting to `PCM16` (`int16`) or lossy OGG/Opus; never allow peaks above `0.0 dBFS` prior to int16 clipping.
   - Measure oversampled true peak (`<= -1.0 dBTP` ceiling) via brickwall/true-peak limiting and verify integrated loudness (`LUFS`) meets target playback specs (`-14` to `-18 LUFS` for game BGM/web, `-23 LUFS` for broadcast/voiceover beds).
4. Carve vocal frequency pockets for voiceover compatibility:
   - Attenuate competing midrange energy in `200-400 Hz` (mud/chest mask) and `2-5 kHz` (presence/intelligibility mask) with dynamic EQ or static notch/bell cuts (`-3` to `-6 dB`) whenever soundtrack or Foley layers play behind narrator TTS or dialogue.
   - Check low-frequency sub-bass summing (`< 120 Hz`) with sidechain or transient shaping against kick/snare hits so combined transients stay within headroom.

## Quarantine rules

- Mark unexecuted offline renders, unmeasured true-peak (`dBTP`) or integrated `LUFS` scans, unverified loop-seam waveform/FFT continuity checks, and unperformed listening checks explicitly as `NOT OBSERVED / NOT VERIFIED`.
- Never report a loop as click-free or broadcast-safe from source inspection alone without rendered waveform and meter telemetry.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status line after section 4 (end section 4 immediately after the last quarantine item):

1. Timing and Loop-Seam Audit: table checking exact sample length against BPM/bar target, phase/zero-crossing alignment, crossfade envelope, and seam click risk.
2. Headroom, Quantization, and Spectral Masking Findings: analysis of pre-quantization float peak levels, true-peak ceiling (`<= -1.0 dBTP`), LUFS normalization, and `200-400 Hz` / `2-5 kHz` vocal pocket conflicts.
3. DSP and Synthesis Code Fixes: concrete sample-accurate frame math, zero-crossing/tail-wrap crossfade, limiter/true-peak headroom, and EQ pocket carving fixes.
4. Unverified Checks (`NOT OBSERVED / NOT VERIFIED`): explicit quarantine of unrun offline render exports, true-peak/LUFS meter outputs, loop-boundary continuity inspections, and subjective listening tests.
