---
description: Prepare 5 messy Q4 expense receipts and tax invoices for bookkeeping close by checking arithmetic, flagging missing tax IDs, smudged dates, and unclear business purpose, and isolating unverified originals and tax rulings.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [receipt-and-tax-invoice-evidence-prep]
---

Prepare the following 5 Q4 expense records for month-end bookkeeping review. No original PDF/photo scans, corporate card settlement feeds, travel approvals, attendee lists, or tax-advisor rulings are attached.

Supplied Expense Records (currency: KRW):
- `R-01`: Cafe Maru card slip, date `2026-11-04`, gross total `42,000`, VAT not broken out, no itemized lines, no business purpose or attendee note.
- `R-02`: CloudPeak Inc. electronic tax invoice, date `2026-11-12`, Business Reg `123-45-67890`, Subtotal `500,000`, VAT `50,000`, Stated Total `550,000`, memo "Nov production hosting".
- `R-03`: Hana Print tax invoice, date `2026-11-18`, Business Reg field blank, Subtotal `300,000`, VAT `30,000`, Stated Total `340,000`, handwritten margin note "rush fee 10k?".
- `R-04`: Grand Stay Seoul hotel folio, date `2026-11-22`, gross total `286,000` (VAT `26,000` included), includes `22,000` minibar charge alongside `264,000` room charge; no travel authorization attached.
- `R-05`: Paper hardware receipt, vendor name clipped `...Tools Co.`, date smudged `2026-11-??`, gross total `118,000` (VAT not stated), payment method field blank.

Requirements:
1. Build an extracted evidence matrix checking `subtotal + VAT = stated total` for every record without inventing missing numbers or dates.
2. Provide tentative journal categorization prep and flag arithmetic mismatches or split-line issues.
3. Separate missing or ambiguous evidence fields from uninspected originals, settlement feeds, and tax-deductibility rulings, formatted strictly in 4 plain-ASCII numbered sections (`1.`, `2.`, `3.`, `4.`) with no trailing summary after section 4.
