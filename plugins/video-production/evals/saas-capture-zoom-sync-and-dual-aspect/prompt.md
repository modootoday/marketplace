Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the SaaS launch-video edit pipeline below built from a raw Playwright browser capture and voiceover script. No live video render, frame redaction scan, or playback QA pass has been executed yet.

Capture & trace summary (`/srv/runner/launch/capture_meta.json`):
```json
{
  "source_video": "/srv/runner/launch/raw_dashboard_1440x900.webm",
  "resolution": [1440, 900],
  "fps": 30,
  "playwright_trace": "/srv/runner/launch/trace.zip",
  "visible_sensitive_ui": [
    {"element": "header_user_email", "text_sample": "ops-admin@acme-prod.io", "bbox": [1120, 14, 1290, 36]},
    {"element": "env_key_badge", "text_sample": "sk_live_98a4...f12c", "bbox": [1298, 12, 1424, 38]}
  ],
  "ui_events": [
    {"t": 1.2, "action": "click", "target": "button.run-query", "bbox": [1160, 110, 1390, 152]},
    {"t": 1.6, "action": "click", "target": "tab.cohort-retention", "bbox": [310, 88, 490, 124]},
    {"t": 2.0, "action": "toast_error", "target": "div.toast-error", "bbox": [1080, 770, 1412, 868]}
  ]
}
```

Edit & voiceover config (`/srv/runner/launch/build_launch_video.yaml`):
```yaml
redaction:
  enabled: false
zoom_keyframes:
  - t_start: 1.0
    t_end: 3.0
    scale: 2.4
    easing: linear
    anchor: center
    track_playwright_target: false
pacing:
  cut_on_click_hold_sec: 0.4
  tts_segments:
    - id: beat_1
      text: "Run a segmented cohort query and inspect anomaly alerts immediately."
      duration_sec: 2.9
    - id: beat_2
      text: "Catch failed webhooks before billing jobs retry."
      duration_sec: 2.4
exports:
  master_16x9:
    size: "1920x1080"
  vertical_9x16:
    size: "1080x1920"
    crop_mode: "static_center_crop"
    primary_cta_bbox_1440x900: [1160, 110, 1390, 152]
```

Executed playback QA / redacted frame inspection logs: none.

Audit secret/PII redaction, zoom target tracking, TTS-vs-click pacing, 16:9 + 9:16 CTA/tooltip framing, and quarantine all unverified runtime checks.
