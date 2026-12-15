Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the tennis broadcast trajectory-overlay script and telemetry metadata below before we publish HUD graphics on a 60fps single-camera baseline rally clip. No frame-overlay render test, reprojection error check, or audio strike offset probe has been run yet.

Clip & overlay config (`/srv/runner/sports/rally_overlay.json`):
```json
{
  "source_clip": "/srv/runner/sports/tennis_rally_60fps.mp4",
  "fps": 60,
  "camera_setup": "single_broadcast_camera_panning",
  "camera_intrinsics_calibrated": false,
  "multi_view_triangulation": false,
  "reference_net_or_pole_height_mapped": false,
  "homography": {
    "landmarks_used": [
      "near_baseline_left_corner",
      "near_baseline_right_corner"
    ],
    "per_frame_update_during_pan": false
  },
  "audio_sync": {
    "strike_peak_offset_checked": false,
    "audio_sample_rate_hz": 48000
  },
  "hud_claims_output": [
    {"frame": 248, "ball_apex_z_m": 2.41, "spin_rpm": 2840, "ground_speed_kmh": 134.2}
  ]
}
```

Tracking script excerpt (`/srv/runner/sports/track_arc.py`):
```python
def estimate_metrics(ball_xy_pixels, H_static):
    # H_static computed from 2 near baseline intersections only
    court_xy = apply_homography(ball_xy_pixels, H_static)
    apex_z_m = (max_pixel_y_drop(ball_xy_pixels) * 0.0185)  # heuristic pixel->meter scale -> 2.41m
    spin_rpm = estimate_spin_from_blur_length(ball_xy_pixels)  # 2840 RPM
    return court_xy, apex_z_m, spin_rpm
```

Executed frame-overlay test / audio strike sync logs: none.

Audit homography landmark sufficiency during panning, occlusion smoothing, audio-cue alignment, quarantine rules for monocular `2.41m` 3D height and `2840` spin RPM claims, and all unverified checks.
