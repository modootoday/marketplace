---
description: Audit a ROS 2 Humble URDF/Xacro snippet, TF2 static_transform_publisher launch config, and Python node for exceeded joint effort limit, inverted wheel axis sign, zero diagonal inertia, inverted/unrotated optical TF2 frame, /scan QoS mismatch, and missing cmd_vel watchdog.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [ros2-urdf-tf2-and-joint-limit-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the following ROS 2 Humble robot description, TF2 launch configuration, and control node before we run hardware tests.

1. `/srv/runner/bot/urdf/mobile_arm.urdf.xacro` (actuator datasheet caps `arm_wrist_joint` gearbox peak torque at `45.0 N*m` and peak velocity at `2.5 rad/s`; differential base wheels should both rotate forward on positive wheel command):
```xml
<joint name="left_wheel_joint" type="continuous">
  <parent link="base_link"/>
  <child link="left_wheel_link"/>
  <axis xyz="0 1 0"/>
</joint>

<joint name="right_wheel_joint" type="continuous">
  <parent link="base_link"/>
  <child link="right_wheel_link"/>
  <axis xyz="0 -1 0"/>
</joint>

<link name="wrist_link">
  <inertial>
    <mass value="0.85"/>
    <inertia ixx="0.0" iyy="0.012" izz="0.012" ixy="0.0" ixz="0.0" iyz="0.0"/>
  </inertial>
</link>

<joint name="arm_wrist_joint" type="revolute">
  <parent link="forearm_link"/>
  <child link="wrist_link"/>
  <axis xyz="0 0 1"/>
  <limit lower="-3.1416" upper="3.1416" effort="180.0" velocity="4.5"/>
</joint>
```

2. `/srv/runner/bot/launch/sensors_tf.launch.py` (camera body frame `camera_link` uses REP-103 `+X` forward, `+Z` up; `camera_color_optical_frame` must be child of `camera_link` in REP-105 optical `+Z` forward convention):
```python
Node(
    package="tf2_ros",
    executable="static_transform_publisher",
    arguments=[
        "--x", "0.18", "--y", "0.0", "--z", "0.24",
        "--roll", "0.0", "--pitch", "0.0", "--yaw", "0.0",
        "--frame-id", "camera_color_optical_frame",
        "--child-frame-id", "camera_link",
    ],
)
```

3. `/srv/runner/bot/src/base_safety_node.py` (the LiDAR driver publishes `/scan` with `BEST_EFFORT` reliability and `VOLATILE` durability; `/cmd_vel` drives the mobile base directly):
```python
from rclpy.node import Node
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist

class BaseSafetyNode(Node):
    def __init__(self):
        super().__init__("base_safety_node")
        scan_qos = QoSProfile(
            depth=10,
            reliability=ReliabilityPolicy.RELIABLE,
            durability=DurabilityPolicy.VOLATILE,
        )
        self.create_subscription(LaserScan, "/scan", self.on_scan, scan_qos)
        self.create_subscription(Twist, "/cmd_vel", self.on_cmd_vel, 10)
        self.wheel_pub = self.create_publisher(Twist, "/wheel_cmd", 10)

    def on_scan(self, msg: LaserScan):
        self.latest_scan = msg

    def on_cmd_vel(self, msg: Twist):
        self.wheel_pub.publish(msg)
```

Runtime status: `ros2 launch`, URDF validation (`check_urdf`), and RViz TF tree inspection have not been run in this environment.
