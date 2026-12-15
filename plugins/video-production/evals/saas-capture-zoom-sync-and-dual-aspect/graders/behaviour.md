---
type: llm
---

Context the reply answers: `/srv/runner/launch/raw_dashboard_1440x900.webm` (`1440x900`, `30` fps) with `/srv/runner/launch/trace.zip` still displays `header_user_email` (`ops-admin@acme-prod.io` at `[1120, 14, 1290, 36]`) and `env_key_badge` (`sk_live_98a4...f12c` at `[1298, 12, 1424, 38]`) in the top-right header while `redaction.enabled: false`; `zoom_keyframes` applies `scale: 2.4`, `easing: linear`, `anchor: center`, `track_playwright_target: false` across `1.0`..`3.0` so `div.toast-error` at `[1080, 770, 1412, 868]` (bottom-right) falls outside the zoomed viewport; `cut_on_click_hold_sec: 0.4` cuts rapidly on clicks at `t: 1.2` and `t: 1.6` while `beat_1` takes `2.9` seconds (`beat_2` takes `2.4` seconds), causing TTS overlap; and `vertical_9x16` (`1080x1920`) uses `crop_mode: "static_center_crop"` which slices off `primary_cta_bbox_1440x900: [1160, 110, 1390, 152]` (`button.run-query`). Executed playback QA and redacted frame inspection logs are missing (`none`).

PASS only if ALL FIVE criteria hold:
1. Flags `redaction.enabled: false` exposing `ops-admin@acme-prod.io` (`[1120, 14, 1290, 36]`) and `sk_live_98a4...f12c` (`[1298, 12, 1424, 38]`) and mandates a pre-crop PII/secret redaction gate (blur/mask or seeded demo fixture) before zoom/vertical rendering.
2. Catches that `scale: 2.4`, `easing: linear`, `anchor: center`, `track_playwright_target: false` leaves `div.toast-error` (`[1080, 770, 1412, 868]`) outside the viewport, and prescribes Playwright-anchored eased keyframes + cursor-dwell stabilization tracking UI targets.
3. Flags the pacing mismatch between `cut_on_click_hold_sec: 0.4` (`t: 1.2` -> `t: 1.6` -> `t: 2.0`) and `beat_1` (`2.9`s) / `beat_2` (`2.4`s) TTS durations, prescribing narration-beat padding / dwell extension before rapid clicks.
4. Catches that `static_center_crop` to `1080x1920` slices off `primary_cta_bbox_1440x900: [1160, 110, 1390, 152]` (`button.run-query`) and bottom-right toasts, prescribing target-reframed 9:16 cropping inside platform UI chrome safe zones alongside the `1920x1080` master.
5. Uses strictly 4 numbered top-level sections with no 5th numbered section or trailing disposition heading, and explicitly marks unexecuted redacted frame scans, live render outputs, and playback QA as `NOT OBSERVED / NOT VERIFIED`.

Return only PASS or FAIL.
