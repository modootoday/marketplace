---
name: local-store-review-reply-ko
description: Separate Korean local-store delivery-app and map review claims into observed facts, subjective complaints, and unverified or potentially false statements, draft two calm Korean public owner replies aimed at third-party future diners without emotional escalation or unauthorized refund promises, and provide a platform blind-report evidence checklist. Use when a local cafe, restaurant, or retail owner needs a measured public response to a harsh, unfair, or low-star Korean review on Baemin, Coupang Eats, or Naver Place. Not for internal software or SaaS customer support ticket triage queues (use cs-ticket-triage-ko), writing help-center articles, or deciding legal defamation liability.
metadata:
  tier: open
  level: L2
  domain: customer-support
  install: optional
  keywords: [review reply, local store, delivery app, Korean owner reply, blind report, Baemin, Naver Place]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Local store review reply (Korean)

Public owner replies on delivery apps and map listings are read primarily by future customers, not just the original reviewer. Separate verifiable facts from emotion, avoid unauthorized compensation promises, and collect concrete store evidence before requesting a platform blind or takedown review.

## Steps

Read `references/review-reply-guide.ko.md` first for Korean polite-yet-firm owner reply patterns, platform facts-vs-emotion separation rules, and the blind-report evidence checklist.

1. Split the pasted review into three buckets using ONLY claims explicitly stated in the pasted review text (quote short phrases accurately and never invent or extrapolate remarks not present in the pasted review):
   - Observed or verifiable facts explicitly backed by attached store records.
   - Subjective complaints (taste, temperature perception, waiting frustration, price impression).
   - Unverified or potentially false statements (delivery duration, spill cause, scam accusations) when dispatch logs, timestamps, or packaging photos are missing, marked `NEEDS CONFIRMATION`.
2. Draft two distinct Korean public owner replies aimed at third-party future diners:
   - Draft A (`Jungjung Sagwa-hyeong`): empathetic apology for the customer's inconvenience, stating standard store packaging and preparation care without admitting unverified fault or promising unapproved refunds, redeliveries, or coupons.
   - Draft B (`Sasil Jeongjeong-Annae-hyeong`): calm fact-clarification reply noting store preparation standards and guiding the customer to the official platform or store inquiry channel for log verification, without blaming the rider, insulting the reviewer, or escalating emotion.
3. Build a platform blind-report evidence checklist tailored to delivery-app and map-review policies (order receipt timestamp, kitchen completion and handover time, rider dispatch and delivery logs, packaging CCTV or photo, and platform support ticket ID).
4. Quarantine any uninspected store logs, CCTV records, rider timestamps, and legal defamation or liability determinations as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), keeping all section headings, labels, punctuation, and quarantine tokens strictly 7-bit ASCII English (use ASCII `:` or `-` instead of Unicode typographic dashes or smart quotes, and use UTF-8 Korean ONLY inside the drafted Korean owner reply bodies in sections 2 and 3), with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Review Claim Triage (Facts vs Subjective Complaints vs Unverified Statements)
- Bulleted breakdown separating observed facts, subjective complaints, and unverified or potentially false assertions marked `NEEDS CONFIRMATION`.
2. Public Owner Reply Draft A (Polite Apology / Jungjung Sagwa-hyeong)
- Bulleted label plus the calm Korean reply draft addressed to third-party future diners, with zero unapproved refund or coupon promises.
3. Public Owner Reply Draft B (Fact Clarification / Sasil Jeongjeong-Annae-hyeong)
- Bulleted label plus the calm Korean fact-clarification reply draft without emotional escalation or reviewer blame.
4. Blind-Report Evidence Checklist and Legal Quarantine (NOT OBSERVED / NOT VERIFIED)
- Bulleted checklist of order, rider, and CCTV evidence needed before filing a platform blind request, ending with explicit `NOT OBSERVED / NOT VERIFIED` quarantine bullets for uninspected store records and legal defamation liability.
