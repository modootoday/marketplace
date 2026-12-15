Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the automated 3-camera video podcast switcher configuration, diarization log excerpt, and generated chapter manifest below. No live FFmpeg pass or CFR transcode has been executed yet.

Episode and camera metadata (`/srv/runner/podcast/ep42_meta.json`):
```json
{
  "actual_runtime": "01:14:40",
  "actual_runtime_sec": 4480,
  "audio_sample_rate_hz": 48000,
  "cameras": [
    {"id": "cam_wide", "format": "CFR 29.97fps"},
    {"id": "cam_host", "format": "CFR 29.97fps"},
    {"id": "cam_guest_iphone", "format": "VFR (min 22.1fps, max 30.0fps)", "reported_drift": "audio lag after 25m"}
  ]
}
```

Switcher config (`/srv/runner/podcast/switcher_config.yaml`):
```yaml
preprocess_vfr_to_cfr: false
reaction_hysteresis_ms: 0
min_shot_hold_sec: 0.4
lapel_bleed_gate_db: null
crosstalk_fallback_cam: null
pause_trim_min_ms: 180
vertical_9x16_crop: "center_static"
validate_chapter_bounds: false
```

Observed diarization / switch trace & LLM chapters (`/srv/runner/podcast/switch_preview.json`):
```json
{
  "crosstalk_laughter_window": "00:31:10 - 00:31:48",
  "ping_pong_cuts_in_window": 42,
  "ping_pong_cause": "lapel bleed and overlapping laughter between cam_host and cam_guest_iphone",
  "llm_chapters": [
    {"title": "Intro & Warmup", "start": "00:00:00", "end": "00:12:18"},
    {"title": "Final Rapid-Fire Highlight", "start": "01:16:12", "end": "01:17:05"}
  ]
}
```

Executed live FFmpeg render / CFR transcode logs: none.

Audit VFR drift, hysteresis and shot-hold ping-ponging, lapel bleed and crosstalk fallback, pause-trim floor (`180ms`), out-of-bounds highlight `01:16:12-01:17:05`, 9:16 speaker framing, and quarantine unverified runs.
