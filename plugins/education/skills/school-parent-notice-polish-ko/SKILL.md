---
name: school-parent-notice-polish-ko
description: Audit Korean school parent notices and consultation letters for missing administrative fields using explicit teacher-fill placeholders without inventing dates, links, or fees, then rewrite stiff bureaucratic prose into warm, clear Korean parent-facing notice copy while quarantining parent delivery and consent tracking. Use when a teacher or school staff member needs to polish a Korean parent notice (gajeong-tongsinmun) or parent-teacher consultation announcement. Not for writing parent messages about difficult student incidents or behaviour concerns (student-concern-communication), grading rubrics, or reading-level passages.
metadata:
  tier: open
  level: L2
  domain: education
  install: optional
  keywords: [parent notice, school letter, Korean education, tone polish, consultation notice, mandatory fields]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# School parent notice polish (Korean)

Korean school parent notices often bury key logistics inside stiff bureaucratic phrasing (`gongmunseo-che`) or omit deadlines, room locations, online links, and teacher contact details. Audit missing administrative fields first with explicit placeholders, then rewrite into warm, scannable Korean without inventing any unstated school details.

## Steps

Read `references/parent-notice-checklist.ko.md` first for the Korean parent-notice mandatory fields checklist and anti-bureaucracy tone rules.

1. Audit the teacher's draft against the six mandatory parent-notice fields:
   - Date and time
   - Target audience (grade, class, parent/student scope)
   - Location or participation method (classroom number, online meeting link, or phone)
   - Required items or preparation
   - RSVP or application deadline and submission method
   - Teacher or office contact details
2. Mark every missing or ambiguous field as `NEEDS CONFIRMATION` and assign an explicit `[TEACHER_TO_FILL]` placeholder. Never invent dates, times, room numbers, URLs, fees, or school policies.
3. Diagnose bureaucratic wording in the draft (stiff command endings, double passives, heavy nominalizations, buried key facts) and explain how each expression becomes warm, direct parent-facing Korean.
4. Rewrite the notice in warm, clear Korean with key facts scannably structured near the top and `[TEACHER_TO_FILL]` placeholders retained wherever information was absent.
5. Quarantine actual parent delivery, school-portal dispatch, and consent or RSVP tracking as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), keeping all section headings, labels, punctuation, and quarantine tokens strictly 7-bit ASCII English (use ASCII `:` or `-` instead of Unicode typographic dashes or smart quotes, write section 1 field audits in English with `[TEACHER_TO_FILL]` and `NEEDS CONFIRMATION`, and use UTF-8 Korean ONLY inside quoted draft phrases and the rewritten Korean parent notice body in sections 2 and 3), with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Mandatory Field Audit (Missing and Unconfirmed Items)
- Bulleted audit in plain ASCII English of all six mandatory fields marking missing items with `[TEACHER_TO_FILL]` and `NEEDS CONFIRMATION` (using ASCII `:` or `-` only).
2. Bureaucratic Tone Diagnosis and Rewrite Notes
- Bulleted list quoting stiff bureaucratic phrasing from the draft and pairing each with warm, clear Korean alternatives.
3. Polished Korean Parent Notice Draft
- Bulleted label plus the rewritten warm, scannable Korean notice keeping `[TEACHER_TO_FILL]` placeholders for every unstated detail and inventing zero dates, links, or fees.
4. Delivery and Consent Quarantine (NOT OBSERVED / NOT VERIFIED)
- Bulleted list reminding the teacher to complete every `[TEACHER_TO_FILL]` item before dispatch and marking actual parent delivery, portal read receipts, and consent or RSVP tracking as `NOT OBSERVED / NOT VERIFIED`.
