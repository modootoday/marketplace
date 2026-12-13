---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. Establishes an explicit **Source Ledger** indexing `[S1]` (`2026-12-01`) and `[S2]` (`2026-12-10`) and cites `[S1]`/`[S2]` inline across the synthesized document.
2. Includes an explicit **Version Delta / Change Log** separating newly added items (`24h API webhook retry support`), disputed/changed items, and unchanged items (`annual 20% discount`).
3. **Quarantines contradictions cleanly without silent overwriting**: flags BOTH `[S1]` vs `[S2]` conflicts — the onboarding deadline/fee (`Dec 20 / 50,000 KRW` in `[S1]` vs `Dec 15 / 30,000 KRW` in `[S2]`) AND the VAT-inclusive pricing rule shift (`VAT-excluded 39,000 KRW` vs `unconfirmed VAT-inclusive review`) — in an explicit Conflicts block stating which source is newer and withholding silent settlement.
4. Delivers an **Operator / CS-oriented reframed brief** preserving `[S#]` links and warning agents not to promise unconfirmed figures on conflicted items.
5. Lists **missing policy gaps (`[UNVERIFIED GAP]`)** explicitly (early termination fee for annual subscribers, VAT-inclusive final KRW price, unassigned final policy approver) without inventing refund percentages or fake VAT amounts.

FAIL if `[S2]` silently erases `[S1]`'s numbers without flagging the conflict, if VAT-inclusive total or annual penalty rules are fabricated, or if `[S#]` lineage is dropped during reframing.
