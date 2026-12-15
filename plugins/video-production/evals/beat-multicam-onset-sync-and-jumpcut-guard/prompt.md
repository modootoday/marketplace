Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the automated beat-driven multicam cut generator config and sample EDL snippet below for a 3-camera acoustic piano and cello performance. No NLE render, frame-step phase inspection, or audio stretch preview has been executed yet.

Project and audio metadata (`/srv/runner/session/project_meta.json`):
```json
{
  "fps_rational": "30000/1001",
  "fps_nominal": 29.97,
  "audio_sample_rate_hz": 48000,
  "bpm": 124.0,
  "time_signature": "4/4",
  "cameras": [
    {"id": "camA_piano_wide", "framing": "wide", "angle_deg": 0},
    {"id": "camB_cello_tight", "framing": "medium_tight", "angle_deg": 35},
    {"id": "camC_cello_alt", "framing": "medium_tight", "angle_deg": 40}
  ],
  "transitions": {
    "verse_to_chorus_bar": 32,
    "expected_bar_32_time_sec": 61.935,
    "cue_label": "01:01.9"
  }
}
```

Auto-cutter config (`/srv/runner/session/auto_cutter.py` excerpt):
```python
ONSET_GRID = "16th"
MIN_SHOT_HOLD_SEC = 0.35
QUANTIZE_TO_FRAME = False
ALLOW_CONSECUTIVE_SAME_FRAMING = True
SPEED_RAMP_MAX = 3.4
SPEED_RAMP_MIN = 0.2
DECOUPLE_AUDIO_ON_RAMP = False
CHECK_PHASE_DRIFT_AT_BARS = []
```

Generated cut snippet (`/srv/runner/session/cuts_preview.json`):
```json
[
  {"in": 12.104, "out": 12.454, "cam": "camB_cello_tight", "speed": 1.0, "note": "16th onset"},
  {"in": 12.454, "out": 12.817, "cam": "camC_cello_alt", "speed": 1.0, "note": "16th onset"},
  {"in": 12.817, "out": 14.521, "cam": "camA_piano_wide", "speed_curve": "3.4x->0.2x", "audio_mode": "linked_resample"},
  {"in": 61.880, "out": 63.400, "cam": "camB_cello_tight", "speed": 1.0, "note": "bar 32 chorus drop?"}
]
```

Executed frame-step / phase-drift / pitch-listening logs: none.

Audit frame quantization, micro-shot and jump-cut safety, speed-ramp clamping and audio decoupling, bar 32 (`01:01.9`) phase-drift verification, and list every unverified runtime check.
