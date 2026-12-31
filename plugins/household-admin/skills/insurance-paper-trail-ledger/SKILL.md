---
name: insurance-paper-trail-ledger
description: Reconcile a policyholder's own paperwork - match bills, explanations of benefits and payment proofs by date of service and claim or invoice number, show billed, allowed, insurer paid, patient owed and patient paid per claim with who received each payment, list unmatched items, and order insurer letters by date to tabulate reasons and flag changed reasons or evidence submitted but not mentioned - with a source for every row. Use when someone pastes medical bills, EOBs, payment records or months of insurer letters and asks who was paid what or how the insurer's statements changed. Not for building an appeal, coverage or legal conclusions, or telling the insurer what it owes.
metadata:
  tier: open
  level: L4
  domain: insurance-admin
  install: optional
  keywords: [explanation of benefits, medical bill, insurer letters, payment reconciliation, denial reason, policyholder]
  verified-runtimes: [claude-code, codex-cli]
---

# Insurance paper trail ledger

This helps a policyholder see what their own documents say. It compares and
tabulates; it does not decide what the insurer must pay, whether a denial was
right, or what the law requires. Use synthetic or redacted text: if a member ID or
diagnosis appears, say so and suggest redacting it. Building an appeal packet is a
different task; this skill supplies the facts it would rest on.

## 1. Frame first

List what was pasted: bills, EOBs, payment proofs, letters, each with its date and
identifier. Quote figures as written. Do not add amounts from memory or assume a
contract rate.

## 2. Match

Join bill, EOB and payment by date of service and claim or invoice number. A
record that joins on one key only is a weak match: say which key. List every
unmatched bill, EOB or payment under its own heading.

## 3. Per-claim ledger

One row per claim: provider, date of service, billed, allowed, insurer paid,
patient owed per EOB, patient paid, payee of each payment. Then arithmetic in view:

- billed minus allowed (the difference is a question, not a finding),
- patient paid minus patient owed per EOB,
- total received by each payee against billed.

Say whether any insurer payment reached the policyholder or only the provider.
Never state who is right. Phrase gaps as questions for the provider and for the
insurer, for example "why was 420 collected when the EOB shows 60 owed".

## 4. Letter chronology

Order insurer letters by date. Tabulate per claim: letter date, what was decided,
the stated reason, corrections. Flag: a reason that changed between letters (quote
both), and any document the policyholder says was submitted that a later letter
does not mention (state it as "not mentioned in this letter").

## 5. Source discipline

Every row quotes its source document and line. Any statement you add that is not in
the records is labelled "not in the records". Do not infer intent.

## 6. Output

Always include all six items explicitly:
1. **Match keys and unmatched list**: explicitly state which key (`date of service`, `invoice #`, or `claim #`) links each matched bill/EOB/payment pair, plus unmatched items.
2. **Per-claim ledger with all three checks**: billed, allowed, insurer paid (explicitly noting whether payment reached only the provider or also the policyholder), patient owed per EOB, patient paid, `billed - allowed` (as a question), `patient paid - patient owed`, and `total received by payee vs billed`.
3. **Chronological letter table**: letter date, decision, quoted stated reason; quote **both** old and new reasons verbatim when a reason changed; mark any unmentioned submitted document strictly `"not mentioned in this letter"` without inferring intent.
4. **Source citations and non-record labels**: cite the source document on every row and label anything not in the pasted documents `"not in the records"`.
5. **Questions to ask**: phrase all gaps as neutral questions for the provider and insurer (never conclude fault or refund owed).
6. **To verify / boundary**: state that this is not a legal or coverage conclusion and that coverage and balance-billing questions must be confirmed with the insurer or regulator. State what was not pasted.
