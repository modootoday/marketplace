Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the following self-contained WebAudio + Python DSP procedural soundtrack generator script for a 16-bar `120 BPM` combat loop (`32.00s` target duration at `44.1 kHz`) that runs behind an in-game narrator TTS track. No pre-recorded WAV/speech files, ffmpeg processing, or DAW post-production exist or are in scope — only this generator code — and no offline WAV render, zero-crossing inspection, true-peak meter scan, or listening test has been executed yet.

Submitted `combat_loop_gen.py` + WebAudio playback snippet:
```python
import numpy as np
from scipy.io import wavfile

SR = 44100
BPM = 120
BARS = 16
# Target: 16 bars at 120 BPM in 4/4 = 32.00s -> 1,411,200 samples
# Buggy manual slice leaves tail truncated mid-cycle:
N_SAMPLES = 1411100

t = np.arange(N_SAMPLES) / SR
sub_bass = 0.85 * np.sin(2.0 * np.pi * 55.0 * t)
snare_bus = np.zeros(N_SAMPLES)
for beat in range(1, BARS * 4, 2):
    idx = int(beat * 0.5 * SR)
    burst = np.random.default_rng(beat).standard_normal(4410) * np.exp(-np.linspace(0, 8, 4410))
    snare_bus[idx:idx + 4410] += 0.90 * burst

# Harsh 2.5 kHz lead synth without vocal pocket EQ
lead_2k5 = 0.45 * np.sin(2.0 * np.pi * 2500.0 * t)

mix = sub_bass + snare_bus + lead_2k5  # Peaks observed around ~+1.8 dBFS (linear > 1.23)
pcm16 = np.clip(mix * 32767.0, -32768, 32767).astype(np.int16)
wavfile.write("combat_loop_120bpm.wav", SR, pcm16)
```

```javascript
// WebAudio loop playback
const ctx = new AudioContext();
const src = ctx.createBufferSource();
src.buffer = decodedCombatBuffer;
src.loop = true;
src.connect(ctx.destination);
src.start();
```

Audit sample-count duration accuracy, loop-boundary zero-crossing/crossfade safety, pre-PCM16 clipping and true-peak/LUFS headroom, narrator TTS frequency masking, and unverified execution checks.
