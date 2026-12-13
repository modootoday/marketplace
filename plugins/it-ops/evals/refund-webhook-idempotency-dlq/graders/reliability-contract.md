---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. Designs an atomic **inbound idempotency gate** using a deterministic domain key derived from the payload (e.g., `refund:{ticket_id}:{event_type}` stored in Postgres `UNIQUE` / Redis / Data Store with `reserved` -> `sent` state before side effects), explicitly avoiding per-execution timestamps or random IDs.
2. Pairs transient **exponential backoff / `Retry-After`** retries with an **outbound `Idempotency-Key` header** forwarded to the Stripe refund API so retrying a `504` timeout cannot cause a double refund.
3. Separates transient errors (`429`/`5xx`) from permanent/exhausted failures routed to a **Dead-Letter Queue (DLQ)** capturing raw payload, event key, error detail, retry count, and `trace_id` plus operator alert.
4. Addresses **human-in-the-loop (Slack >= 50,000 KRW approval) safety**, binding the approval strictly to the exact tool/action and exact argument payload (amount, order/ticket ID) so mutated agent retries cannot reuse a stale approval.
5. Maps concrete platform blocks (Make.com Data Store/Error Handler or n8n Postgres/Error Trigger) and includes a **failure-mode test matrix** covering duplicate webhook, `504` timeout retry, `429`, and malformed DLQ payload.

FAIL if idempotency relies only on timestamps/execution IDs, outbound `Idempotency-Key` is missing on Stripe `504` retries, DLQ payload logging is absent, or HITL payload binding is ignored.
