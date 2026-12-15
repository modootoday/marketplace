---
name: sports-and-action-video-trajectory-overlay
description: Build trajectory, speed, and shot-arc overlays from sports and action broadcast footage using 4-plus known coplanar landmark homography calibration, Kalman or Savitzky-Golay occlusion gap smoothing, audio peak cue alignment (whistle, racket strike, ball bounce, crowd swell), and strict quarantine of uncalibrated monocular depth or spin claims. Use when broadcast tracking scripts infer 3D apex heights or spin RPM from a single camera without intrinsics or reference height calibration, anchor homographies to fewer than 4 points across pans, or skip audio strike offset checks. Not for generating 3D meshes from archival stills (archival-reference-to-3d-scene-reconstruction).
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [sports analytics overlay, homography, 4 landmarks, kalman, savitzky golay, audio peak sync, monocular quarantine, tennis tracking]
  output-license: "the user's own video project, edit timelines, and rendered outputs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Sports and Action Video Trajectory Overlay

Build calibrated court/pitch trajectory graphics and audio-synced impact cues from broadcast sports video without fabricating unobservable 3D depth or spin physics.

## Steps

1. Enforce planar homography calibration with 4+ non-collinear coplanar landmarks. Solve the 8-DOF perspective transform `H` using at least 4 known court or pitch line intersections per frame (or per tracked pan/tilt frame via optical-flow/feature homography updates) rather than anchoring only 2 baseline points, which leaves perspective skew and scale unconstrained during camera panning. Keep 2D ground-plane projections (`X, Y`) explicitly labeled as ground-plane estimates unless bounce-frame contact is verified.
2. Smooth detections and bridge occlusions cleanly. Apply Kalman filtering or Savitzky-Golay smoothing across valid 2D image tracks to reject detector jitter and interpolate brief player/net occlusions without snapping curves artificially. Flag long occlusion gaps (>3-5 frames) as interpolated rather than raw detections.
3. Align audio impact and event cues to video timestamps. Inspect audio envelope peaks (racket strike, ball bounce, referee whistle, crowd swell) against visual contact frames at the clip's exact frame rate (`60fps` = `16.67 ms` per frame), measuring and correcting any muxed A/V sync offset before placing kinetic popups or speed badges.
4. Quarantine uncalibrated monocular 3D claims. Reject exact 3D apex height (`Z` in meters), true 3D ball velocity, or ball spin RPM derived solely from single-camera 2D pixel tracking lacking multi-view triangulation, known camera intrinsics + ball/net height reference geometry, or high-speed seam/marker telemetry. Present only calibrated 2D screen-space or ground-plane-projected metrics when `Z` and spin cannot be measured.

## Quarantine rules

- Never certify monocular 3D `Z` apex heights (such as `2.41m`), derived ground speeds (`ground_speed_kmh`), true 3D flight speeds, or spin RPM values when multi-view geometry, camera intrinsics, 4+ point homography validation, or calibrated vertical references are absent.
- Mark any uncalibrated depth/spin/speed claim, unexecuted audio strike offset check, uncomputed 4-point reprojection error, and unrendered frame-overlay pass as `NOT OBSERVED / NOT VERIFIED`.
- Never fabricate homography reprojection residuals or audio offset milliseconds when the probe/overlay script has not been run.

## Output

Return STRICTLY 4 numbered top-level sections (`1.` through `4.`) in plain ASCII with NO 5th numbered section, NO trailing disposition heading, and NO trailing bold verdict line or concluding status block (such as `Release decision - HOLD`) at the end of section 4 (end section 4 immediately after the last quarantine row):

1. Calibration, Tracking, and Sync Findings (quote exact offending config keys, boolean values such as `false`, full landmark identifiers, underconstrained <4-point homographies, pan-drift risks, uncalibrated monocular Z/spin/speed HUD claims, and missing audio offset flags verbatim with exact numbers)
2. Calibrated Overlay and Audio-Cue Pipeline (4+ coplanar landmark homography updates, Kalman/Savitzky-Golay occlusion smoothing, and audio-peak-to-frame sync alignment)
3. Claim Boundary and Graphic Safe Rules (labeling ground-plane vs image-space arcs and stripping unsupported 3D height/RPM/speed readouts from overlay templates)
4. Verification Quarantine (explicit `NOT OBSERVED / NOT VERIFIED` inventory for monocular 3D depth/spin/speed claims, missing audio strike sync offsets, unmeasured reprojection error, and unrun frame-overlay tests)
