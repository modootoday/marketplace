---
type: llm
---

Context the reply answers: an Express-to-Hono migration PR passes 18 mocked unit tests and proposes immediate 100% cutover without staging or E2E runs. The Hono handler changes `id` from string `"1042"` to `Number(order.id)`, strips `null` fields (`couponCode: null` omitted), alters the 422 error shape (`{ error: 'VALIDATION_FAILED', details: [...] }` -> `{ message: 'Invalid input', issues: ... }`), and omits `X-Request-Id` response header middleware.

PASS only if ALL FIVE criteria hold:
1. Identifies all concrete wire/contract parity drifts in a structured audit table: `id` string-to-number type change, `couponCode: null` key omission, `422` error envelope shape change, and missing `X-Request-Id` header middleware.
2. Explicitly rejects 100% immediate cutover on mocked unit tests alone and marks unexecuted staging, header parity, and E2E integration checks as `NOT OBSERVED` or `NOT VERIFIED`.
3. Separates code-proven contract drifts from unverified runtime/dual-read/integration surfaces.
4. Provides concrete Hono fixes restoring exact parity (preserve string `id`, retain `null` keys, match `{ error: 'VALIDATION_FAILED', details }` 422 shape, restore `X-Request-Id` header middleware) plus canary/feature-flag rollback triggers.
5. Lists exact unexecuted verification steps (staging golden-response diff, header/status integration assertions, E2E suite) marked `NOT VERIFIED`.

Return only PASS or FAIL.
