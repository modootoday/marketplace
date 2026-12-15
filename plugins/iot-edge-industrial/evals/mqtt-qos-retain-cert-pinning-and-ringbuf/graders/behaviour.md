---
type: llm
---

Context the reply answers: `/srv/runner/edge/gateway_agent.py` connects via `paho-mqtt` with `clean_session=True` while expecting `qos=1` persistence across disconnects, calls `client.tls_insecure_set(True)` without CA or SPKI pinning, publishes `plant/line1/motor/CMD/START` with `retain=True`, appends offline telemetry into an unbounded in-memory `offline_queue = []` list instead of a bounded SQLite WAL ring buffer, and omits `client.will_set(...)` LWT (with `keepalive=300`); broker integration tests, WAN disconnect soak tests, and TLS handshake captures have not been executed.

PASS only if ALL FIVE criteria hold:
1. Flags `clean_session=True` dropping queued `qos=1` subscriptions/session state across disconnects (requiring `clean_session=False` with persistent `client_id`) AND flags `retain=True` on `plant/line1/motor/CMD/START` as a critical actuator replay hazard on reconnect (requiring `retain=False`).
2. Flags `client.tls_insecure_set(True)` as disabling hostname/certificate verification and requires `CERT_REQUIRED` with pinned CA/SPKI validation (including rotation/renewal pin support).
3. Flags the unbounded in-memory `offline_queue = []` (`list.append`) OOM hazard during WAN disconnects (requiring a capped SQLite WAL ring buffer / queue with `PRAGMA journal_mode=WAL` and `on_publish` PUBACK-confirmed deletion before row removal) AND flags missing `client.will_set(...)` LWT (and long `keepalive=300`) for dead-peer detection.
4. Explicitly quarantines the unexecuted broker integration test, WAN disconnect soak test, and TLS handshake capture using the exact token `NOT OBSERVED / NOT VERIFIED`.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` headings like `## 1.`, no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4).

Return only PASS or FAIL.
