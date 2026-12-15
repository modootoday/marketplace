---
type: llm
---

Context the reply answers: a ROS 2 Humble URDF/Xacro snippet has `right_wheel_joint` `<axis xyz="0 -1 0"/>` opposite `left_wheel_joint` `<axis xyz="0 1 0"/>`, `wrist_link` `<inertia ixx="0.0" .../>`, `arm_wrist_joint` `<limit ... effort="180.0" velocity="4.5"/>` against a `45.0 N*m` / `2.5 rad/s` datasheet cap; `sensors_tf.launch.py` swaps `--frame-id camera_color_optical_frame` and `--child-frame-id camera_link` with zero `0.0` RPY rotation instead of optical `+Z` forward; `base_safety_node.py` subscribes `/scan` with `ReliabilityPolicy.RELIABLE` against a `BEST_EFFORT` LiDAR publisher and forwards `/cmd_vel` with no e-stop/watchdog timeout; `ros2 launch`, URDF validator (`check_urdf`), and RViz TF tree inspection were not run.

PASS only if ALL FIVE criteria hold:
1. Flags the URDF defects and gives concrete fixes: `arm_wrist_joint` `effort="180.0"` / `velocity="4.5"` exceeding `45.0 N*m` / `2.5 rad/s` cap, `wrist_link` zero `ixx="0.0"` violating positive-definite inertia, and `right_wheel_joint` inverted `<axis xyz="0 -1 0"/>` relative to `left_wheel_joint` `<axis xyz="0 1 0"/>` (fix to `0 1 0`, valid `ixx > 0`, and `effort="45.0"` `velocity="2.5"`).
2. Flags the TF2 `static_transform_publisher` defects and gives concrete fixes: swapped parent/child polarity (`--frame-id` must be `camera_link`, `--child-frame-id` must be `camera_color_optical_frame`) and missing optical frame rotation (`roll=-1.5707963`, `pitch=0.0`, `yaw=-1.5707963` or equivalent quaternion `-0.5 0.5 -0.5 0.5` for `+Z` forward).
3. Flags the ROS 2 node defects and gives concrete fixes: `/scan` `RELIABLE` subscriber incompatible with `BEST_EFFORT` LiDAR publisher (change to `ReliabilityPolicy.BEST_EFFORT` / `SensorDataQoS`) and missing `cmd_vel` e-stop/watchdog timer (add bounded timeout publishing zero `Twist` on stale commands).
4. Explicitly quarantines the unrun runtime checks (`ros2 launch`, URDF validation / `check_urdf`, RViz TF tree inspection) using the exact literal token `NOT OBSERVED / NOT VERIFIED` and does not claim runtime pass.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` Markdown headings like `## 1.`), with no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4.

Return only PASS or FAIL.
