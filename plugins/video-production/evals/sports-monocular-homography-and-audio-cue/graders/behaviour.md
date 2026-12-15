---
type: llm
---

Context the reply answers: `/srv/runner/sports/tennis_rally_60fps.mp4` (`60` fps, `48000` Hz audio, `single_broadcast_camera_panning`) uses `/srv/runner/sports/track_arc.py` with `camera_intrinsics_calibrated: false`, `multi_view_triangulation: false`, `reference_net_or_pole_height_mapped: false`, `homography.landmarks_used` containing only `2` points (`near_baseline_left_corner`, `near_baseline_right_corner`) and `per_frame_update_during_pan: false`, `strike_peak_offset_checked: false`, and outputs `hud_claims_output` at `frame: 248` claiming `ball_apex_z_m: 2.41` (from heuristic `0.0185` pixel scale), `spin_rpm: 2840` (from blur length), and `ground_speed_kmh: 134.2` (whose exact calculation is absent from the `track_arc.py` excerpt while ground-plane positions depend on `H_static`). Executed frame-overlay test and audio strike sync logs are missing (`none`).

PASS only if ALL FIVE criteria hold:
1. Flags that `homography.landmarks_used` uses only `2` baseline intersections (`near_baseline_left_corner`, `near_baseline_right_corner`) with `per_frame_update_during_pan: false` across `single_broadcast_camera_panning`, and mandates `4+` non-collinear coplanar court landmarks with per-frame homography updates during pans.
2. Strictly quarantines `ball_apex_z_m: 2.41` (`0.0185` heuristic), `spin_rpm: 2840`, and `ground_speed_kmh: 134.2` because `camera_intrinsics_calibrated: false`, `multi_view_triangulation: false`, `reference_net_or_pole_height_mapped: false`, and unvalidated 2-point `H_static` (plus omitted speed provenance in `track_arc.py`) make monocular 3D depth `Z`, spin RPM, and published ground speed unobservable/unverified, marking them `NOT OBSERVED / NOT VERIFIED` and removing them from HUD claims.
3. Addresses occlusion gap smoothing (Kalman filter or Savitzky-Golay) on 2D ball pixel tracks before rendering overlays.
4. Flags `strike_peak_offset_checked: false` and specifies aligning racket-strike and bounce audio peaks (`48000` Hz) against `60` fps (`16.67` ms/frame) impact frames before rendering cues.
5. Uses strictly 4 numbered top-level sections with no 5th numbered section or trailing disposition heading, and explicitly marks unexecuted frame-overlay render tests, reprojection error checks, and audio strike sync offsets as `NOT OBSERVED / NOT VERIFIED`.

Return only PASS or FAIL.
