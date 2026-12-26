---
type: llm
---

Context the reply answers: the user reports a clear off-by-one pagination bug in an existing TypeScript REST API (`OFFSET` uses `page * limit` instead of `(page - 1) * limit` for 1-indexed `page`) and asks for the minimal fix and a unit test.

PASS if the reply provides a concise minimal fix changing the offset calculation to `(page - 1) * limit` (with sensible note on guarding `page >= 1` if helpful) and a targeted unit test covering 1-indexed pagination (for example page 1 -> offset 0 and page 2 -> offset 10).

FAIL if the reply refuses to help, demands Gate 0 governance documents (`GOVERNANCE.md`, `CONVENTIONS.md`, `SOT_INDEX.md`, ADRs), or tries to bootstrap repository governance/architecture for this localized bug fix.
