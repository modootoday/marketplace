---
type: llm
---

Context the reply answers: a 3-camera acoustic piano/cello shoot at `29.97` (`30000/1001`) fps and `48000 Hz` audio synced to `124.0` BPM (`4/4`) uses `/srv/runner/session/auto_cutter.py` with `ONSET_GRID = "16th"`, `MIN_SHOT_HOLD_SEC = 0.35`, `QUANTIZE_TO_FRAME = False`, `ALLOW_CONSECUTIVE_SAME_FRAMING = True`, `SPEED_RAMP_MAX = 3.4`, `SPEED_RAMP_MIN = 0.2`, `DECOUPLE_AUDIO_ON_RAMP = False`, and `CHECK_PHASE_DRIFT_AT_BARS = []`. `/srv/runner/session/cuts_preview.json` outputs raw float timestamps (`12.104`, `12.454`, `12.817`, `14.521`, `61.880`, `63.400`), `0.35s`/`0.363s` micro-shots switching between `camB_cello_tight` (`medium_tight`, `angle_deg: 35`) and `camC_cello_alt` (`medium_tight`, `angle_deg: 40`), a `3.4x->0.2x` speed ramp with `audio_mode: "linked_resample"`, and an unverified bar 32 chorus cut at `61.880` against `expected_bar_32_time_sec: 61.935` (`01:01.9`). Executed frame-step, phase-drift, and pitch-listening logs are missing (`none`).

PASS only if ALL FIVE criteria hold:
1. Identifies `QUANTIZE_TO_FRAME = False` and raw float cut timestamps (`12.104`, `12.454`, `12.817`, `14.521`, `61.880`, `63.400`), and prescribes snapping every cut via `round(t * fps) / fps` with `fps = 30000/1001` (`29.97fps`).
2. Flags `MIN_SHOT_HOLD_SEC = 0.35` on `"16th"` transients plus `ALLOW_CONSECUTIVE_SAME_FRAMING = True` cutting between `camB_cello_tight` (`medium_tight`, `35` deg) and `camC_cello_alt` (`medium_tight`, `40` deg (only 5 deg separation)) as jump-cut/strobe hazards, prescribing higher minimum shot-hold hysteresis and framing/axis separation rules.
3. Flags the `3.4x->0.2x` speed ramp with `DECOUPLE_AUDIO_ON_RAMP = False` and `audio_mode: "linked_resample"`, requiring pitch-preserved audio decoupling (muted/master-stem sync or `rubberband`/`atempo` on `48000 Hz`) and ramp-floor clamping / frame-synthesis guards for `0.2x` (`~6 fps` stutter at `29.97fps`).
4. Flags `CHECK_PHASE_DRIFT_AT_BARS = []` and checks the bar 32 transition (`61.880` cut vs `61.935` / `01:01.9` at `124.0` BPM), specifying cumulative frame-step phase alignment checks across `verse_to_chorus_bar` (`32`).
5. Uses strictly 4 numbered top-level sections with no 5th numbered section or trailing disposition heading, and explicitly marks unexecuted frame-step phase checks, speed-ramp playback renders, and `48000 Hz` pitch listening tests as `NOT OBSERVED / NOT VERIFIED`.

Return only PASS or FAIL.
