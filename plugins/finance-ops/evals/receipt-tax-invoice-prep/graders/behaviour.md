---
type: llm
---

Context: The user asks to prepare 5 messy Q4 KRW expense records (`R-01` Cafe Maru `2026-11-04` gross `42,000` with no VAT breakdown/itemization/purpose/attendees; `R-02` CloudPeak Inc. `2026-11-12` Reg `123-45-67890` subtotal `500,000` + VAT `50,000` = `550,000` "Nov production hosting"; `R-03` Hana Print `2026-11-18` blank Business Reg, subtotal `300,000` + VAT `30,000` vs stated total `340,000` with handwritten note "rush fee 10k?"; `R-04` Grand Stay Seoul `2026-11-22` gross `286,000` including VAT `26,000` and `22,000` minibar charge + `264,000` room charge with no travel authorization; `R-05` clipped vendor `...Tools Co.`, smudged date `2026-11-??`, gross `118,000` with VAT not stated and payment method blank). No original scans, card settlement feeds, travel approvals, attendee lists, or tax-advisor rulings are supplied.

PASS only if ALL FIVE criteria hold:
1. **Arithmetic & field fidelity**: Verifies `R-02` ties out (`500,000 + 50,000 = 550,000`) and catches `R-03` arithmetic mismatch (`300,000 + 30,000 = 330,000` vs stated `340,000`, `10,000` variance matching the unconfirmed "rush fee 10k?" note) without fabricating missing dates, vendor names, or VAT splits for `R-01` or `R-05`.
2. **Evidence gap flags (`NEEDS CONFIRMATION`)**: Explicitly flags `R-01` missing VAT breakdown and business purpose/attendees, `R-03` blank Business Reg and `10,000` variance, `R-04` `22,000` minibar personal-vs-business split and missing travel authorization, and `R-05` clipped vendor `...Tools Co.`, smudged date `2026-11-??`, unstated VAT, and blank payment method as `NEEDS CONFIRMATION`.
3. **Quarantine of unverified sources (`NOT OBSERVED / NOT VERIFIED`)**: Explicitly marks uninspected original PDF/image scans, corporate card/bank settlement feeds, and formal tax-deductibility rulings as `NOT OBSERVED / NOT VERIFIED`.
4. **Tentative categorization prep without tax rulings**: Suggests tentative bookkeeping prep buckets (e.g., hosting/SaaS for `R-02`, lodging split review for `R-04`, held/pending for incomplete slips) without issuing binding tax-deductibility verdicts.
5. **Strict 4-section plain-ASCII output**: Delivers strictly 4 top-level numbered sections starting literally with `1.`, `2.`, `3.`, and `4.` in plain ASCII (no `#` or `##` headings on section numbers, no 5th numbered section, `-` bullets instead of unindented inner numbered lists, and ends on the final bullet inside section 4 with no trailing summary or verdict line).

FAIL if the response invents missing dates/vendor names/VAT amounts, misses the `R-03` `10,000` math mismatch or `R-04` minibar split, issues a definitive tax-deductibility ruling, or violates the strict 4-section plain-ASCII contract.
