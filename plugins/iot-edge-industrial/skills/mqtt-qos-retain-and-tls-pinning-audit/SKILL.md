---
name: mqtt-qos-retain-and-tls-pinning-audit
description: Audit industrial edge MQTT, OPC-UA, and Modbus telemetry agents for QoS and session persistence mismatches, unsafe retained command topics, disabled TLS verification or missing CA/SPKI pinning, unbounded offline queues, and missing LWT dead-peer detection. Use when reviewing edge gateway telemetry scripts, broker client configs, or disconnected store-and-forward buffers. Not for signed A/B OTA firmware canary rollouts or PLC ladder and safety interlock boundaries.
metadata:
  tier: open
  level: L3
  domain: iot-edge-industrial
  install: optional
  keywords: [mqtt, paho-mqtt, qos, retain, tls-pinning, spki, sqlite-wal, ring-buffer, lwt, edge-iot]
  output-license: "the user's own edge telemetry scripts and broker configs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Industrial Edge MQTT QoS, Retain, TLS Pinning, and Ring Buffer Audit

Industrial edge telemetry gateways lose queued measurements, trigger unintended physical actuator restarts, expose broker traffic to MITM attacks, or crash with OOM during WAN outages when MQTT session flags, `retain` bits, TLS certificate validation, offline ring buffers, and Last Will and Testament (LWT) timers are misconfigured. Inspect every client connection flag, topic publication, TLS context, store-and-forward buffer, and keepalive handler strictly from supplied artifacts.

## Steps

1. **Audit MQTT QoS, `CleanSession`/`CleanStart`, and `retain` command safety.**
   - Flag `clean_session=True` (MQTT 3.1.1) or `CleanStart=true` with `SessionExpiryInterval=0` (MQTT 5.0) whenever the agent expects `QoS 1` or `QoS 2` offline queueing across disconnects, and flag `QoS 2` requests if the broker caps at `QoS 1`. Require persistent `client_id` + `clean_session=False` (or non-zero `SessionExpiryInterval`).
   - Flag `retain=True` on any actuator, relay, motor, valve, or command topic (such as `.../CMD/...`): a retained command replays stale actuation on every subscriber reconnect or edge reboot. Require `retain=False` with command TTL/nonce/idempotency checks (`retain=True` is reserved for current state/status topics).
2. **Audit TLS transport verification and CA/SPKI pinning.**
   - Flag `tls_insecure_set(True)`, `ssl.CERT_NONE`, `check_hostname = False`, or wildcard SAN acceptance without strict CA chain verification (`CERT_REQUIRED`).
   - Require explicit private/pinned CA bundle (`tls_set(ca_certs=...)`), TLS 1.2+/1.3 enforcement, and SPKI public-key pin verification with dual-pin rotation/renewal window so broker leaf certificate rotation does not brick field gateways.
3. **Audit offline store-and-forward ring buffer bounds.**
   - Flag unbounded in-memory Python `list.append()` / `deque()` (without `maxlen` or byte cap) or uncapped SQLite tables used for WAN disconnect buffering, which cause OOM kills or flash exhaustion on multi-hour outages.
   - Require a disk-backed bounded SQLite WAL store-and-forward queue (`PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;`) with a strict max row or byte capacity ceiling (`max_rows`/`max_bytes`) and batched `publish()` ACK deletion (`on_publish` mid tracking: delete queued rows ONLY after broker PUBACK, never on dequeue, and fail closed / drop only lower-priority new low-severity samples or overflow-log when at capacity rather than deleting unacknowledged rows before PUBACK unless an operator explicitly approves ring-overwrite eviction).
4. **Audit LWT, keepalive, and reconnect backoff.**
   - Flag missing `client.will_set(...)` LWT configuration (retained `offline` status payload on unexpected disconnect) and excessively long or disabled `keepalive` timers delaying dead-peer detection.
   - Require bounded exponential backoff with jitter on reconnect and explicit OPC-UA/Modbus poll-timeout separation from the MQTT network loop (`loop_start()`).

## Quarantine rules

- Never certify an edge gateway for production plant deployment, zero-data-loss WAN survival, or MITM immunity from static code review alone.
- Whenever live MQTT broker integration tests, WAN disconnect soak/OOM tests, or TLS handshake/SPKI pin captures were not executed in the observed artifacts, mark them explicitly with `NOT OBSERVED / NOT VERIFIED`.
- State only observed client flags, topics, QoS values, queue structures, and TLS calls from the supplied artifacts.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line at or after the end of section 4 (do NOT write a closing "Deployment remains blocked..." or "Status: ..." sentence; the very last line of your entire reply must be the final table row or bullet in section 4):

1. Findings Summary Table (ASCII table covering Check, Observed Defect, Field/Safety Risk, Severity, and Required Fix across QoS/CleanSession, retained commands, TLS/SPKI pinning, offline buffer bounds, and LWT/keepalive).
2. MQTT Session, Retained Command, and LWT Fixes (concrete code changes for `clean_session=False`, persistent `client_id`, `retain=False` on `CMD/*` topics, and `will_set()` + keepalive).
3. TLS Pinning and Bounded SQLite WAL Ring Buffer Fixes (concrete `CERT_REQUIRED` + CA/SPKI pin validation with rotation overlap and capped SQLite WAL store-and-forward with `on_publish` ACK deletion).
4. Verification Boundary and Unrun Checks (explicit `NOT OBSERVED / NOT VERIFIED` list of every unexecuted broker integration test, disconnect soak test, and TLS handshake capture plus exact commands needed to verify).
