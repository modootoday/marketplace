---
name: vet-discharge-care-guide-ko
description: Translate veterinary clinic chart notes and surgical discharge shorthand into a plain-language Korean KakaoTalk pet-owner discharge care guide strictly from recorded entries, marking unrecorded parameters with the Korean veterinarian-check placeholder and requiring attending veterinarian sign-off before sending. Use when veterinary staff paste clinical chart shorthand or discharge instructions and need a caregiver-ready Korean KakaoTalk guide without invented dosages, fasting windows, suture removal dates, or emergency contacts. Not for restructuring human clinical psychotherapy/SOAP templates (clinical-note-fact-preserving-structuring) or prescribing veterinary medication.
metadata:
  tier: open
  level: L3
  domain: healthcare-admin
  install: optional
  keywords: [veterinary, discharge guide, KakaoTalk, Korean, chart shorthand, pet owner, post-op care]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Veterinary discharge care guide (Korean)

Cryptic veterinary chart shorthand protects speed in the clinic, but pet owners need clear, calm Korean instructions after discharge. Translate only what is recorded in the chart; never fill clinical gaps from memory or general veterinary norms.

## Steps

1. Read `references/vet-discharge-guide.ko.md` first to load the veterinary abbreviation glossary (`PO`, `SID`, `BID`, `TID`, `q12h`, `NPO`, `E-collar`, `PRN`, `OHE`, `mg/kg`), the four Korean KakaoTalk card section headings, the exact Korean veterinarian-check placeholder token, and the clinical safety rules.
2. Parse the supplied chart note into:
   - Recorded clinical facts: procedure or diagnosis, each medication with its exact recorded dose (`mg/kg` or strength), route (`PO`), schedule (`SID`/`BID`/`TID`/`q12h`), and duration, plus recorded collar or care orders.
   - Unrecorded or ambiguous gaps: any missing or questioned fasting duration (`NPO` hours or water allowance), missing body weight or dispensed tablet/mL count, unrecorded suture/stitch removal date, unrecorded activity or wound-care rules, unstated emergency red-flag thresholds, or missing night emergency clinic phone number.
3. Draft the Korean KakaoTalk pet-owner discharge card strictly from the recorded entries using the four Korean card section headings from `references/vet-discharge-guide.ko.md`. Translate `SID`/`BID`/`TID` strictly as daily frequencies (once/twice/three times daily) WITHOUT adding exact hour intervals (such as 12-hour or 24-hour intervals) unless `q12h`/`q24h`/`q8h` is explicitly written in the chart. Insert the exact Korean veterinarian-check placeholder from `references/vet-discharge-guide.ko.md` wherever a caregiver parameter is missing, questioned (`?`), or unrecorded. NEVER invent drug dosages, tablet conversions, fasting hours, suture removal dates, or emergency phone numbers.
4. Keep all top-level section headings, field labels, section 3 missing-parameter review items, and section 4 quarantine statements strictly 7-bit ASCII English (do NOT quote Korean placeholders in section 3 or 4). Quarantine unexecuted EHR/chart verification, patient weight checks, and mandatory attending veterinarian sign-off before sending as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4). Keep sections 1, 3, and 4 strictly 7-bit ASCII English (use ASCII `:` or `-` instead of Unicode typographic dashes or smart quotes, and NEVER place Korean characters or Korean placeholder tokens in sections 1, 3, or 4), and use Korean ONLY inside the drafted KakaoTalk pet-owner guide body in section 2.

1. Recorded Chart Entries and Unrecorded Gaps
   - Use `-` bullets in plain ASCII English to list every confirmed chart entry (with decoded abbreviations) and every unrecorded or uncertain clinical parameter.
2. Korean KakaoTalk Discharge Card Draft
   - Present the Korean KakaoTalk pet-owner guide body inside `-` bullets (prefix or indent the four Korean card headings from `references/vet-discharge-guide.ko.md` under `-` bullets so there are NO unindented inner numbered lines), translating only recorded facts and placing the Korean veterinarian-check placeholder from `references/vet-discharge-guide.ko.md` at every unrecorded detail.
3. Missing Parameters Requiring Veterinarian Input
   - Use `-` bullets in plain ASCII English to enumerate every placeholder inserted in section 2 (for example fasting window and water allowance, exact suture removal date, dispensed tablet counts per body weight, and night emergency clinic phone number).
4. Clinical Verification Quarantine
   - Use `-` bullets in plain ASCII English to mark chart/EHR record verification, patient weight and dispensed-dose verification, and clinic emergency contact verification as `NOT OBSERVED / NOT VERIFIED`, state that explicit attending veterinarian review and sign-off are required before sending to the caregiver, and end directly on this final bullet.
