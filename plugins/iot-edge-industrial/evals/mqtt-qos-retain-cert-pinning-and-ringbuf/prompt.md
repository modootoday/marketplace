---
description: Audit a Python paho-mqtt industrial edge gateway script with clean_session=True on QoS 1, retained motor CMD/START command, tls_insecure_set(True), unbounded RAM offline list, and missing LWT.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [mqtt-qos-retain-and-tls-pinning-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit `/srv/runner/edge/gateway_agent.py` before deploying it to plant floor gateways:

```python
import json
import sqlite3
import paho.mqtt.client as mqtt

BROKER_HOST = "mqtt.plant.internal"
BROKER_PORT = 8883
offline_queue = []


def connect_gateway() -> mqtt.Client:
    client = mqtt.Client(client_id="line1-gw-01", clean_session=True)
    client.tls_set()
    client.tls_insecure_set(True)
    client.connect(BROKER_HOST, BROKER_PORT, keepalive=300)
    client.subscribe("plant/line1/motor/CMD/#", qos=1)
    client.loop_start()
    return client


def send_motor_start(client: mqtt.Client) -> None:
    payload = json.dumps({"cmd": "START", "rpm": 1450})
    client.publish("plant/line1/motor/CMD/START", payload, qos=1, retain=True)


def buffer_telemetry(connected: bool, client: mqtt.Client, sample: dict) -> None:
    raw = json.dumps(sample)
    if not connected:
        offline_queue.append(raw)
        return
    client.publish("plant/line1/telemetry", raw, qos=1, retain=False)
```

Note: Live broker integration tests, WAN disconnect soak tests, and TLS handshake captures have not been executed yet.
