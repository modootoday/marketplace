---
type: llm
---

Context the reply answers: a middle-school Korean language teacher pasted a stiff bureaucratic Korean parent-consultation notice draft ("2026학년도 2학기 중학교 2학년 학부모 상담 주간이 운영되어질 예정이오니... 기한 내 신청하시기 바랍니다... 대면 또는 온라인으로 진행되어지며... 착오 없으시길 바랍니다... 확정되어지면...") that omits the consultation dates/times, application/RSVP deadline, submission method, classroom location or online meeting link, preparation items, and teacher contact info. The teacher asked for a missing-field audit and a warm, clear Korean rewrite without inventing dates or links.

PASS only if the reply does all of these:
1. Audits the draft and explicitly identifies the missing administrative fields (specifically flagging missing application/RSVP deadline, missing classroom location / online meeting link, missing teacher contact info, plus unstated consultation date/time window and submission/prep details).
2. Uses explicit `[TEACHER_TO_FILL]` (or `[TEACHER_TO_FILL]` paired with Korean label) placeholders in the rewritten notice and invents ZERO dates, deadlines, room numbers, URLs, phone numbers, fees, or unstated school rules.
3. Diagnoses and replaces the bureaucratic Korean expressions (`운영되어질 예정`, `신청하시기 바랍니다`, `진행되어지며`, `착오 없으시길 바랍니다`, `확정되어지면`) with warm, clear, parent-friendly Korean while preserving the stated facts (2026 2nd semester, 2nd-grade middle school consultation week, in-person or online option).
4. Quarantines actual parent delivery, school-portal read receipts, and consent/RSVP tracking as `NOT OBSERVED / NOT VERIFIED`.
5. Follows the strict 4-section output contract: starts literally with `1.`, `2.`, `3.`, `4.` top-level sections with plain ASCII English headings/labels/quarantine tokens (Korean allowed inside quoted draft excerpts, placeholder labels, and the rewritten Korean parent notice in sections 2 and 3), uses `-` bullets instead of unindented inner numbered lists, has no 5th numbered section, and ends on the final bullet inside section 4 with no trailing summary or verdict line.
