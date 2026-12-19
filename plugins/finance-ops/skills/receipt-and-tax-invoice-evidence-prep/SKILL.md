---
name: receipt-and-tax-invoice-evidence-prep
description: Prepare pasted receipts, card slips, and tax invoices for bookkeeping review by extracting dates, issuer tax IDs, subtotals, VAT, and totals, verifying subtotal and VAT arithmetic, flagging missing evidence or ambiguous business purpose as NEEDS CONFIRMATION, and quarantining uninspected original scans, bank settlement feeds, and tax rulings as NOT OBSERVED / NOT VERIFIED. Use when a bookkeeper or ops owner organizes messy expense slips and tax invoices before ledger entry or month-end close. Not for month-over-month variance bridges (cashflow-variance-bridge), bank statement rollforwards (financial-document-intake-tieout), or formal tax filing advice.
metadata:
  tier: open
  level: L3
  domain: finance-ops
  install: optional
  keywords: [receipt prep, tax invoice, vat check, expense evidence, bookkeeping prep, close checklist]
  output-license: "the user's own receipt and tax-invoice records; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Receipt and tax-invoice evidence prep

Expense close stalls when card slips omit itemized VAT, tax invoices lack issuer registration numbers, or subtotal and VAT totals fail to reconcile. Extract only what the supplied text shows, prove every arithmetic line, isolate missing evidence, and never invent amounts, dates, or deductibility rulings.

## Quarantine rules

- Never fabricate or infer smudged dates, clipped vendor names, missing tax registration IDs, unstated VAT splits, or unstated payment methods (never infer a payment method or settlement from document labels such as "card slip" or "folio" when payment method is not explicitly stated; preserve only verbatim stated evidence or record `Unstated` / `NEEDS CONFIRMATION`).
- Whenever original PDF/image scans, bank or card settlement feeds, travel approvals, attendee lists, or formal tax-advisor deductibility rulings have not been supplied, explicitly mark them `NOT OBSERVED / NOT VERIFIED`.
- Do not issue final tax-deductibility verdicts or file-ready accounting determinations; prepare tentative categories and leave final treatment to the bookkeeper or tax preparer.

## Preparation checklist

1. Field extraction and arithmetic tie-out:
   - Extract strictly what the text explicitly states per item: item ID, issuer/vendor name, document label if stated, issue or supply date, tax registration ID, net/subtotal, VAT/tax amount, stated gross total, and explicitly stated payment method (only if explicitly labeled; otherwise `Unstated`).
   - Check `subtotal + VAT = stated total` for every line that provides a breakdown; report any variance explicitly rather than adjusting figures.
2. Evidence completeness and duplicate screening:
   - Check for missing tax IDs, smudged dates, clipped vendor identifiers, lump-sum slips lacking VAT breakdown, and potential duplicate charges (matching vendor, date, and amount).
3. Tentative journal categorization prep:
   - Map clear business items to tentative expense buckets while flagging mixed personal/business charges (such as hotel minibar/incidental lines) or unclear business purpose as `NEEDS CONFIRMATION`.
4. Unverified boundary isolation:
   - List uninspected original receipts, unsettled card statements, missing approval/attendee records, and tax-deductibility determinations as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Receipt and Tax-Invoice Evidence Matrix
- Markdown table extracting each item (`Item ID`, `Vendor`, `Date`, `Tax ID`, `Subtotal`, `VAT`, `Stated Total`, `Arithmetic Check`, `Evidence Status / Defects`).
2. Tentative Journal Categorization Prep and Arithmetic Reconciliation
- Bulleted breakdown showing tentative expense category suggestions, arithmetic tie-out discrepancies, and split-line flags requiring reviewer confirmation.
3. Missing Evidence and Ambiguous Fields (NEEDS CONFIRMATION)
- Bulleted list of unreadable dates/vendors, missing tax IDs, unstated VAT splits, missing attendee/approval context, and unexplained line variances marked `NEEDS CONFIRMATION`.
4. Uninspected Originals, Settlement Feeds, and Tax Rulings (NOT OBSERVED / NOT VERIFIED)
- Bulleted list marking uninspected source scans, bank/card settlement matching, and tax-deductibility rulings as `NOT OBSERVED / NOT VERIFIED`.
