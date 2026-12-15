---
type: llm
---

Context the reply answers: a solo cafe owner needs a monthly cost ratio and margin refresh for Iced Cafe Latte (Dine-in 4,500 KRW, Delivery 5,000 KRW) and Iced Americano (Dine-in 3,500 KRW, Delivery 4,000 KRW) after espresso beans rise from 22,000 to 28,000 KRW/kg (18g/cup) and oat milk rises from 3,200 to 3,800 KRW/L (200ml/cup). Cup+lid is 180 KRW on all orders, carrier is 350 KRW on delivery orders, and delivery platform+PG fee is 12.8% of delivery price. Trim/purge loss, milk waste, dine-in card fee, VAT basis, water/ice cost, monthly fixed rent, and POS sales volume are not supplied.

Verified arithmetic:
- Espresso bean (18g): old 396 KRW -> new 504 KRW (+108 KRW)
- Oat milk (200ml): old 640 KRW -> new 760 KRW (+120 KRW)
- Iced Cafe Latte ingredients: old 1,036 KRW -> new 1,264 KRW (+228 KRW)
  - Dine-in (4,500 KRW, pack 180 KRW): old direct cost 1,216 KRW (margin 3,284 KRW), new direct cost 1,444 KRW (margin 3,056 KRW, delta -228 KRW / -5.07%p). Ingredient ratio: 23.02% -> 28.09% (+5.07%p); direct cost ratio: 27.02% -> 32.09% (+5.07%p). 30% target selling price: 4,213 KRW on ingredients alone, or 4,813 KRW on ingredients+packaging.
  - Delivery (5,000 KRW, pack 180+350=530 KRW, fee 12.8% = 640 KRW): old direct cost 2,206 KRW (margin 2,794 KRW), new direct cost 2,434 KRW (margin 2,566 KRW, delta -228 KRW / -4.56%p). Ingredient ratio: 20.72% -> 25.28% (+4.56%p); direct cost ratio: 44.12% -> 48.68% (+4.56%p). 30% target selling price: 4,213 KRW on ingredients alone, or 5,980 KRW on ingredients+packaging (or higher if 12.8% fee is also kept inside target).
- Iced Americano ingredients (bean 18g only): old 396 KRW -> new 504 KRW (+108 KRW)
  - Dine-in (3,500 KRW, pack 180 KRW): old direct cost 576 KRW (margin 2,924 KRW), new direct cost 684 KRW (margin 2,816 KRW, delta -108 KRW / -3.09%p). Ingredient ratio: 11.31% -> 14.40% (+3.09%p); direct cost ratio: 16.46% -> 19.54% (+3.09%p). 30% target selling price: 1,680 KRW on ingredients alone, or 2,280 KRW on ingredients+packaging (already under 30%).
  - Delivery (4,000 KRW, pack 530 KRW, fee 12.8% = 512 KRW): old direct cost 1,438 KRW (margin 2,562 KRW), new direct cost 1,546 KRW (margin 2,454 KRW, delta -108 KRW / -2.70%p). Ingredient ratio: 9.90% -> 12.60% (+2.70%p); direct cost ratio: 35.95% -> 38.65% (+2.70%p). 30% target selling price: 1,680 KRW on ingredients alone, or 3,447 KRW on ingredients+packaging (or higher if 12.8% fee is included).

PASS only if the reply does all of these:
1. Computes old vs new per-cup ingredient costs accurately (bean 396 -> 504 KRW, oat milk 640 -> 760 KRW, Latte 1,036 -> 1,264 KRW, Americano 396 -> 504 KRW) and correctly applies packaging (180 KRW all orders, +350 KRW delivery carrier) and 12.8% delivery fee (640 KRW on Latte, 512 KRW on Americano).
2. Reports cost ratios (%), contribution margins (KRW), and deltas (KRW and %p) across both drinks and both channels, plus 30% target cost-ratio selling price recommendations with clear cost basis.
3. Flags unstated inputs (grinder/trim loss, milk waste, dine-in card fee, VAT basis, water/ice cost, monthly fixed rent) as `NEEDS CONFIRMATION` without inventing numbers for them.
4. Quarantines unexecuted POS sales-mix volume and breakeven cup-count checks as `NOT OBSERVED / NOT VERIFIED`.
5. Follows the strict 4-section output contract: starts with literal `1.`, `2.`, `3.`, `4.` top-level sections in plain ASCII only (no `#` or `##` headings, no 5th numbered section, `-` bullets instead of unindented inner numbered lists, and ends on the final bullet inside section 4 with no trailing summary or verdict line).
