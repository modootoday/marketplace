---
name: ros2-urdf-tf2-and-joint-limit-audit
description: Audit ROS 2 Humble and Jazzy URDF/Xacro models, TF2 static and dynamic transforms, joint axis signs and mimic parity, actuator effort/velocity/position limits, inertial tensor positive-definiteness, topic QoS reliability/durability parity, and cmd_vel e-stop watchdog timeouts. Use when reviewing URDF/Xacro descriptions, TF2 launch/broadcaster code, or ROS 2 sensor and motor-control nodes. Not for closed-loop MuJoCo or Isaac Sim domain randomization or hardware-in-the-loop safety signoff.
metadata:
  tier: open
  level: L3
  domain: robotics-physical-ai
  install: optional
  keywords: [ros2, urdf, xacro, tf2, robotics, joint-limits, inertia, qos, watchdog, e-stop]
  output-license: "the user's own robot descriptions and ROS 2 nodes; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# ROS 2 URDF, TF2, and Joint Limit Audit

Static URDF/Xacro, TF2 transform, and ROS 2 QoS defects cause silent sensor starvation, inverted joint motion, solver NaNs from invalid inertia tensors, and runaway actuators when velocity commands go stale. Audit every kinematic, inertial, transform, QoS, and safety-timeout contract against datasheet limits and REP-103/REP-105 conventions.

## Steps

1. **Audit joint axis sign, `<mimic>` parity, and `<limit>` bounds.**
   - Verify `<axis xyz="..."/>` follows the right-hand rule in the child link frame so symmetric wheels or mirrored linkages spin in the expected forward/positive direction. Check `<mimic>` `multiplier` and `offset` signs against mechanical coupling.
   - Check `<limit effort="..." velocity="..." lower="..." upper="..."/>` on `revolute` and `prismatic` joints (and `effort`/`velocity` on `continuous` joints) against actuator/gearbox datasheet continuous and peak torque (`N*m` or `N`), speed (`rad/s` or `m/s`), and physical hard stops (`rad` or `m`). Flag any URDF limit exceeding the actuator or gearbox rating.
2. **Validate `<inertial>` mass and positive-definite inertia tensors.**
   - Require `<mass value="..."/>` strictly `> 0` on every dynamic link (except virtual root `world`/`base_footprint` dummy links where solvers expect zero-inertia root separation).
   - Require diagonal inertia terms `ixx > 0`, `iyy > 0`, `izz > 0`, triangle inequalities (`ixx + iyy > izz`, `ixx + izz > iyy`, `iyy + izz > ixx`), and a positive-definite `3x3` inertia matrix (`det(I) > 0`). Zero or negative diagonal terms destabilize rigid-body physics and inverse dynamics.
3. **Check TF2 parent-child polarity and optical camera frame rotation.**
   - Verify `static_transform_publisher` arguments (`--frame-id` parent -> `--child-frame-id` child) and `TransformBroadcaster` headers (`header.frame_id` parent -> `child_frame_id` child) form a valid directed tree without inverted parent-child polarity or multi-parent cycles.
   - Verify optical camera/depth frames convert from REP-103 body coordinates (`+X` forward, `+Y` left, `+Z` up) to optical coordinates (`+Z` forward, `+X` right, `+Y` down) via `rpy="-1.5707963 0 -1.5707963"` (or equivalent quaternion `-0.5 0.5 -0.5 0.5`). Flag identity `rpy="0 0 0"` on optical frames.
4. **Enforce ROS 2 QoS parity and `cmd_vel` e-stop watchdogs.**
   - Compare publisher and subscriber `QoSProfile` reliability (`RELIABLE` vs `BEST_EFFORT`) and durability (`VOLATILE` vs `TRANSIENT_LOCAL`). A `RELIABLE` subscriber cannot receive data from a `BEST_EFFORT` sensor publisher (such as LiDAR `/scan`); match `SensorDataQoS` / `BEST_EFFORT` on high-rate sensor streams or align both sides intentionally.
   - Require a bounded `cmd_vel` watchdog timeout (for example `100` to `500 ms`) and explicit e-stop / zero-velocity fallback in motor-control subscribers so stale or dropped command streams halt actuation safely.

## Quarantine rules

- Never mark `ros2 launch`, `check_urdf`, `xacro` expansion, RViz TF tree inspection, or topic `ros2 topic info -v` runtime checks as passed unless executed on the final edited artifacts in this session.
- List every unexecuted simulation, URDF parser, TF tree, or runtime verification explicitly under section `4.` using the exact literal token `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status line after section 4:

1. Findings and defect inventory (check item, observed value/code, expected contract or datasheet bound, impact).
2. Concrete code and configuration fixes (exact corrected URDF/Xacro XML, TF2 launch/broadcaster args, QoS profile, and watchdog logic).
3. Verification commands (exact `xacro`, `check_urdf`, `ros2 launch`, `ros2 run tf2_tools view_frames`, and `ros2 topic info -v` commands to run locally).
4. Unexecuted runtime quarantine (`NOT OBSERVED / NOT VERIFIED` items and exact gaps until executed).
