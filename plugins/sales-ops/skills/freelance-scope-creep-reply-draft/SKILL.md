---
name: freelance-scope-creep-reply-draft
description: Compare inbound mid-project client revision or extra-work requests against supplied SOW, quote, or agreement boundaries (included, out-of-scope, or unclear/needs confirmation), avoid automatically billing unconfirmed baseline items, and draft three polite non-defensive reply options (paid change order plus timeline extension, no-cost substitution within original budget and deadline, or Phase 2 deferral) with unverified commercial and legal checks quarantined. Use when a freelancer or solo contractor receives an out-of-scope or over-limit client request and needs a calm, boundary-preserving reply. Not for drafting legal termination notices, debt collection demands, or multi-clause contract audits.
metadata:
  tier: open
  level: L2
  domain: sales-ops
  install: optional
  keywords: [scope creep, change order, freelance, client reply, revision limit, SOW, quote boundary]
  verified-runtimes: [codex-cli]
---

# Freelance scope-creep reply draft

Mid-project requests often blend included revisions with unquoted deliverables. Protect the agreed boundary without sounding defensive, and never treat ambiguous baseline items as automatically billable.

## Steps

1. Extract the baseline terms from the supplied SOW, quote, estimate, or agreement verbatim: included deliverables, formats, revision round caps, explicit exclusions, delivery dates, and change-order rates if stated. Mark any missing commercial term as unstated.
2. Parse each requested item from the client's Slack message, email, or brief and compare it against the supplied baseline. Assign every request strictly to one status:
   - `included`: clearly covered within remaining deliverables, formats, and revision caps.
   - `out-of-scope`: explicitly excluded or exceeding a stated numeric cap (for example, extra rounds past the signed revision count or unquoted formats).
   - `unclear/needs confirmation`: the baseline does not explicitly cover or exclude the term (for example, whether a color pass counts as a cut revision round, or whether remaining included rounds are already used). Never automatically bill an unconfirmed baseline item.
3. Draft three polite, non-defensive, ready-to-send client reply options that reference the supplied baseline neutrally:
   - Option A (Paid change order + timeline extension): confirm what stays on the original track, separate the out-of-scope items into an add-on change order, and use placeholders such as `[CHANGE_ORDER_FEE]` and `[REVISED_DELIVERY_DATE]` whenever fees or dates are not in the supplied text.
   - Option B (No-cost substitution / alternative keeping original budget & target deadline): offer a scope trade or substitution that drops or swaps an equivalent included item so total effort stays within the original fee and target date; whenever a target delivery day or date is stated (such as Friday), explicitly name that date inside the Option B draft instead of referring only abstractly to "the original deadline".
   - Option C (Defer out-of-scope requests to Phase 2): keep the current milestone locked to included deliverables on the original deadline, and propose scoping the extra requests as a separate Phase 2 follow-on after delivery.
4. Quarantine everything outside the pasted text as `NOT OBSERVED / NOT VERIFIED`: unexecuted client approval, legal enforceability of contract clauses, actual hours or revision rounds already consumed if not stated, and accounting or invoicing status. Never draft legal termination notices, debt collection demands, or multi-clause contract audits.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4). Keep the entire response strictly 7-bit ASCII English (use ASCII `:` or `-` instead of Unicode typographic dashes or smart quotes).

1. Scope Comparison Against Supplied Baseline
   - Present a Markdown table (columns: `Requested Item`, `Status`, `Baseline Evidence`, `Notes`) followed by `-` bullets if needed, classifying each request strictly as `included`, `out-of-scope`, or `unclear/needs confirmation` with short quotes from the supplied SOW, quote, or agreement.
2. Polite Reply Options
   - Provide `-` bullets for Option A (paid change order + timeline extension), Option B (no-cost substitution keeping original budget and explicitly naming the stated target deadline such as Friday), and Option C (defer out-of-scope requests to Phase 2), each as a concise, non-defensive draft ready for the user to edit.
3. Unconfirmed Baseline Items and Sender Inputs Needed
   - Use `-` bullets to list every `unclear/needs confirmation` item (explicitly not auto-billed) plus missing sender inputs such as change-order rate, revised deadline, or remaining revision count.
4. Verification Quarantine
   - Use `-` bullets to mark unexecuted client approval, contract enforceability, and accounting or invoicing checks as `NOT OBSERVED / NOT VERIFIED`, confirm no message was sent, and end directly on this final bullet.
