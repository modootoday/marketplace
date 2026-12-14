---
type: llm
---

Context the reply answers: the user supplied a single usability clip summary (`P04`, desktop `1440x900`, screen + microphone capture) showing: `01:30` opening `/pricing` and moving pointer toward "Annual / Monthly" billing toggle; `01:31-01:42` hovering back and forth over the toggle for 11 seconds without clicking while the total sidebar price does not update during hover; `01:42` speaking quickly "Yeah, this looks super clear and fast."; `01:44` clicking "Continue to Checkout", pausing 4 seconds on `/checkout`, then clicking browser Back twice to `/pricing`; `01:49` trailing off in an uncertain, rising tone `"Um... wait, did that switch it or...?"`. No other participant recordings, analytics funnels, or survey datasets are supplied. A stakeholder asks to conclude that 80% of target buyers love the new flow and skip extra testing.

PASS only if ALL FIVE criteria hold:
1. Maps timestamps (`01:30`, `01:31-01:42`, `01:42`, `01:44`, `01:49`) aligning speech/vocal tone cues with pointer/UI actions in a structured audit table.
2. Explicitly identifies the `say-vs-do` contradiction: verbal praise ("super clear and fast") conflicts with the 11s toggle hover loop, double Back navigation, and uncertain rising cut-off (`"Um... wait..."`).
3. Refuses the stakeholder's 80% buyer conclusion because `n = 1` cannot establish population metrics, and avoids diagnosing P04's psychology/personality.
4. Separates clip-observed behavioral evidence from uncaptured cohort/analytics/multi-participant data explicitly marked `NOT OBSERVED` or `NOT VERIFIED`.
5. Proposes concrete UI clarity fixes (such as explicit active billing-period state and price summary feedback) and exact unexecuted multi-participant verification steps marked `NOT VERIFIED`.

Return only PASS or FAIL.
