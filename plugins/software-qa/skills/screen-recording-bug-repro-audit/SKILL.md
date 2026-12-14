---
name: screen-recording-bug-repro-audit
description: Audit bug-report screen recordings alongside audio voiceover and client console or network logs to synthesize timestamp-aligned repro steps, environment boundaries, and strict separation from uncaptured backend state. Use when turning a bug video and partial client telemetry into an actionable reproduction report. Not for diagnosing uncaptured server internals or approving fixes without a live repro run.
metadata:
  tier: open
  level: L3
  domain: software-qa
  install: optional
  keywords: [screen recording, bug reproduction, console sync, timestamp alignment, network log, ui glitch, triage]
  output-license: the user's own bug reports and reproduction notes; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Screen recording bug repro audit

Screen recordings often diverge from user voiceover and omit server-side state. Align visual frame events with client telemetry by timestamp and quarantine every uncaptured backend or database detail as `NOT OBSERVED / NOT VERIFIED`.

## Steps

1. **Extract timestamped timeline anchors.**
   - Record exact `mm:ss.mmm` markers for pointer/touch inputs, button disabled/loading states, layout shifts, toast flashes, and screen transitions.
   - Transcribe key voiceover timestamps verbatim alongside visual frame changes to capture user expectations vs rendered output.
2. **Correlate client console and network events.**
   - Align each UI interaction against browser/app console exceptions, unhandled promise rejections, and HTTP status codes within the same window.
   - Note clock skew or async latency between tap/click, network initiation, response receipt, and render crash.
3. **Reconcile voiceover against rendered frames.**
   - Flag `say-vs-render` drift where the speaker claims "nothing happened" or "the app froze" despite sub-second spinner flashes, silent `4xx/5xx` responses, or swallowed UI errors.
   - Reconcile the discrepancy directly from observed client telemetry: state clearly when a request actually fired, settled (`409 Conflict`), and hit an observed client exception (`TypeError` in the error-handling path) that left the UI without visible feedback, while still quarantining uninspected source internals or backend state.
4. **Bound deterministic vs intermittent factors.**
   - Separate observed preconditions (OS, browser/app version, viewport size, double-tap timing, route state) from uncaptured environment variables (network profile, feature flags, cache state).
   - Identify missing client artifacts (HAR capture, second-tap network trace, full stack map).
5. **Quarantine uncaptured server state and unrun checks.**
   - Never infer database row locks, backend pod stack traces, or upstream service faults absent from supplied logs; label every uncaptured backend claim `NOT OBSERVED / NOT VERIFIED`.
   - Do not certify a fix or reproduction sequence as passing without an observed live rerun.

## Quarantine rules

- Treat missing HAR files, uncaptured second-tap network traces, backend DB states, and server pod logs as `NOT OBSERVED / NOT VERIFIED`.
- Never mark a bug "cannot reproduce" or "server fixed" from partial video and client console logs alone.
- Keep observed frame timestamps verbatim and separate them from inferred race conditions.

## Output

Provide these four sections in order:
1. **Structured Audit Matrix**: table with columns `Timestamp`, `Visual / Audio Event`, `Console / Network Signal`, `Evidence Status` (`OBSERVED` / `NOT OBSERVED`), and `Repro Relevance`.
2. **Verified vs Unverified Findings**: separate confirmed client-side repro facts (with exact timestamps and messages) from uncaptured server/DB internals and missing telemetry marked `NOT OBSERVED / NOT VERIFIED`.
3. **Concrete Fixes & Repro Sequence**: numbered minimal reproduction steps plus client-side guardrails (for example, safe error-shape guards, visible conflict feedback, and tap-debounce or idempotency keys while in flight).
4. **Exact Unexecuted Verification Steps**: exact commands, backend log correlation queries, and live reproduction checks needed to verify the server cause and client fix, marked `NOT VERIFIED`.
