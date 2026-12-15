# robotics-physical-ai

## What it does

Audit ROS 2 Humble and Jazzy URDF/Xacro models, TF2 static and dynamic frames, actuator joint effort and velocity limits, inertial tensors, topic QoS parity, and cmd_vel e-stop watchdogs.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.177.4 (`gpt-6.3-astra`), 2026-12-15 (see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install robotics-physical-ai@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add robotics-physical-ai@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `ros2-urdf-tf2-and-joint-limit-audit` | URDF/Xacro `<axis xyz>` sign and `<mimic>` parity, `<limit>` bounds against actuator datasheets, inertial tensor positive-definiteness, TF2 parent-child polarity and optical frame rotation, ROS 2 QoS reliability/durability parity, and `cmd_vel` e-stop watchdog timeouts |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Audit this URDF/Xacro wrist joint effort limit, zero inertia tensor, TF2 static_transform_publisher optical camera frame, and ROS 2 /scan RELIABLE vs BEST_EFFORT QoS mismatch.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/robotics-physical-ai`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `urdf-tf2-axis-sign-and-joint-effort-bounds` | ros2-urdf-tf2-and-joint-limit-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
