# iot-edge-industrial

## What it does

Audit industrial edge MQTT, OPC-UA, and Modbus telemetry agents for QoS and CleanSession mismatches, dangerous retained command topics, disabled TLS certificate pinning, unbounded in-memory offline queues, and missing LWT detection.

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
claude plugin install iot-edge-industrial@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add iot-edge-industrial@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `mqtt-qos-retain-and-tls-pinning-audit` | Industrial edge MQTT, OPC-UA, and Modbus telemetry client audits for `clean_session=True` / `CleanStart=true` vs `QoS 1/2` session loss, stale `retain=True` actuator command loops, disabled TLS / missing CA/SPKI pinning, unbounded in-memory offline queues vs bounded SQLite WAL ring buffers, and missing LWT/keepalive dead-peer detection |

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
Audit this Python paho-mqtt edge gateway script that connects with clean_session=True for QoS 1 delivery, publishes motor CMD/START with retain=True, sets tls_insecure_set(True), buffers offline messages in a Python list, and omits will_set().
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/iot-edge-industrial`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `mqtt-qos-retain-cert-pinning-and-ringbuf` | mqtt-qos-retain-and-tls-pinning-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
