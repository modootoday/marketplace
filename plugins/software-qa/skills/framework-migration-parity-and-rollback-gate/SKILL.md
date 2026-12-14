---
name: framework-migration-parity-and-rollback-gate
description: Audit framework, runtime, ORM, or SDK migrations for public API contract parity, wire serialization equivalence, HTTP status and error-shape parity, header propagation, cache or database dual-read hazards, canary rollback triggers, and unrun integration gates. Use when reviewing an Express-to-Hono, Next.js, ORM, or SDK migration PR before rollout. Not for greenfield API design or approving migrations on mocked unit tests alone.
metadata:
  tier: open
  level: L3
  domain: software-qa
  install: optional
  keywords: [framework migration, wire parity, serialization, rollback gate, dual-read, http error shape, canary]
  output-license: the user's own migration audits and rollback plans; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Framework migration parity and rollback gate

Framework and ORM migrations often pass mocked unit tests while breaking live clients on JSON serialization, error envelopes, headers, or cache/DB state. Gate every migration against explicit contract parity and mark unexecuted integration or staging runs as `NOT VERIFIED`.

## Steps

1. **Compare public API and wire serialization contracts.**
   - Diff baseline vs migrated JSON payloads for `Date` formatting (ISO-8601 UTC vs epoch/local), `null` vs omitted optional keys, integer vs string IDs, and decimal or currency rounding.
   - Flag implicit serializer helpers (`Object.entries` null-stripping, `Number(...)` coercion on string IDs, ORM transformer defaults) that mutate wire types.
2. **Audit HTTP status, error-code shape, and header parity.**
   - Verify HTTP status codes and validation error envelopes (top-level code key, `details` array vs `issues` map, field path formatting).
   - Check middleware-propagated response and trace headers (`X-Request-Id`, `Cache-Control`, CORS, `Set-Cookie` attributes) between baseline and migrated routers.
3. **Inspect cache and database dual-read/write hazards.**
   - Check cache key prefixes, serialization versions, TTL semantics, null-row mapping, and mixed-version traffic compatibility during rolling or canary deployments.
   - Flag unverified assumptions about ORM query defaults, transaction isolation, or connection pool limits.
4. **Define measurable canary and rollback triggers.**
   - Require staged canary/feature-flag rollout instead of immediate 100% cutover whenever wire or middleware surfaces change.
   - Set concrete abort thresholds (5xx rate spike, 4xx validation error surge, p95 latency regression, schema contract mismatch) and instant reversible cutback steps.
5. **Quarantine mocked passes and unrun E2E checks.**
   - Reject mocked unit-test passes as proof of end-to-end wire parity; label missing contract diffs, staging captures, and E2E runs as `NOT OBSERVED / NOT VERIFIED`.

## Quarantine rules

- Never equate mocked unit tests with live HTTP wire, header, or serialization parity.
- Mark unexecuted staging traffic diffs, cache/DB dual-read checks, and E2E suites as `NOT OBSERVED / NOT VERIFIED`.
- Block 100% cutover recommendations whenever rollback triggers or integration checks remain unverified.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Contract Surface`, `Baseline Behavior`, `Migrated Behavior`, `Status` (`PARITY` / `DRIFT` / `NOT VERIFIED`), and `Required Fix`.
2. **Verified vs Unverified Findings**: separate code-proven serialization, status, or header drifts from unexecuted staging, dual-read, and E2E parity checks marked `NOT OBSERVED / NOT VERIFIED`.
3. **Concrete Fixes & Rollback Gate**: exact serializer, error-envelope, and header middleware fixes plus explicit canary/feature-flag rollback triggers.
4. **Exact Unexecuted Verification Steps**: exact HTTP contract diff commands, staging golden-response checks, and E2E integration suites required before rollout, marked `NOT VERIFIED`.
