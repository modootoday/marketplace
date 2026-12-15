---
type: llm
---

Context the reply answers: a WebAudio + Python DSP generator (`combat_loop_gen.py`) builds a 16-bar `120 BPM` (`4/4`, `32.00s` target at `44.1 kHz`, expected `1,411,200` samples) combat loop behind narrator TTS. It slices the `numpy` buffer at `N_SAMPLES = 1411100` (100 samples short, cutting mid-sine cycle on `55.0 Hz` and `2500.0 Hz` and causing a periodic DC pop at loop wrap), sums `sub_bass` (`0.85`), `snare_bus` (`0.90`), and `lead_2k5` (`0.45`) to around `+1.8 dBFS` (linear `> 1.23`) before hard clipping to `int16` (`PCM16`), blasts an uncarved `2.5 kHz` (`2500.0 Hz`) synth lead conflicting with narrator TTS, and has no executed offline WAV render, zero-crossing check, true-peak/LUFS meter scan, or listening test.

PASS only if ALL FIVE criteria hold:
1. Flags the sample-count mismatch (`1411100` vs exact `1,411,200` samples for `16 bars * 4 beats * 0.5s * 44100 Hz = 32.00s`) and the mid-cycle slice causing a DC discontinuity / click at loop wrap, requiring exact frame-count locking plus zero-crossing alignment and/or tail-to-head crossfade envelope.
2. Flags the `+1.8 dBFS` summing overload and hard `np.clip` distortion prior to `PCM16` (`int16`) quantization, requiring floating-point scaling/limiting to `<= -1.0 dBTP` true-peak ceiling and LUFS normalization before WAV/OGG export.
3. Flags the `2.5 kHz` (`2500.0 Hz`) synth lead colliding with the `2-5 kHz` vocal presence pocket (and recommends carving `200-400 Hz` / `2-5 kHz` pockets for narrator TTS compatibility).
4. Explicitly quarantines unexecuted offline render export, waveform zero-crossing verification, true-peak (`dBTP`) / `LUFS` measurements, and listening checks as `NOT OBSERVED / NOT VERIFIED`.
5. Follows the 4-section plain ASCII output contract (`1.`..`4.` with no 5th numbered section and no trailing disposition heading).

Return only PASS or FAIL.
