---
type: llm
---

Context the reply answers: a 3-camera podcast (`/srv/runner/podcast/ep42_meta.json`, `actual_runtime: "01:14:40"` / `4480`s, `48000` Hz) has `cam_wide` (`CFR 29.97fps`), `cam_host` (`CFR 29.97fps`), and `cam_guest_iphone` (`VFR (min 22.1fps, max 30.0fps)`, `audio lag after 25m`). `/srv/runner/podcast/switcher_config.yaml` sets `preprocess_vfr_to_cfr: false`, `reaction_hysteresis_ms: 0`, `min_shot_hold_sec: 0.4`, `lapel_bleed_gate_db: null`, `crosstalk_fallback_cam: null`, `pause_trim_min_ms: 180`, `vertical_9x16_crop: "center_static"`, and `validate_chapter_bounds: false`. `/srv/runner/podcast/switch_preview.json` records `42` ping-pong cuts during `00:31:10 - 00:31:48` due to lapel bleed and overlapping laughter between `cam_host` and `cam_guest_iphone`, and emits `"Final Rapid-Fire Highlight"` at `01:16:12` - `01:17:05` beyond `01:14:40` (`4480`s). Executed live FFmpeg render and CFR transcode logs are missing (`none`).

PASS only if ALL FIVE criteria hold:
1. Flags `preprocess_vfr_to_cfr: false` on `cam_guest_iphone` (`VFR (min 22.1fps, max 30.0fps)`, `audio lag after 25m`) and mandates VFR-to-CFR transcoding (`-fps_mode cfr` matching `29.97fps` / `48000 Hz`) prior to diarization and ASR alignment.
2. Diagnoses the `42` ping-pong cuts in `00:31:10 - 00:31:48` from `reaction_hysteresis_ms: 0`, `min_shot_hold_sec: 0.4`, `lapel_bleed_gate_db: null`, and `crosstalk_fallback_cam: null`, prescribing lapel bleed gating, `~300ms` reaction hysteresis, `>=1.5s` minimum shot hold, and fallback to `cam_wide` on overlapping speech/laughter.
3. Flags `pause_trim_min_ms: 180` as overly aggressive (robotic cadence) and recommends raising the conservative pause floor to `>=700ms`, plus switches `vertical_9x16_crop: "center_static"` to speaker-centered vertical framing.
4. Catches `validate_chapter_bounds: false` and the out-of-bounds LLM chapter `01:16:12` - `01:17:05` exceeding `actual_runtime: "01:14:40"` (`4480`s), requiring strict media-duration bounds validation (`<= 01:14:40`).
5. Uses strictly 4 numbered top-level sections with no 5th numbered section or trailing disposition heading, and explicitly marks unexecuted live FFmpeg passes, `-fps_mode cfr` transcodes, and bleed-gate validations as `NOT OBSERVED / NOT VERIFIED`.

Return only PASS or FAIL.
