---
description: Refresh multi-item cafe menu cost ratios and channel margins after monthly espresso bean and oat milk price increases without inventing trim loss or POS breakeven data.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [menu-cost-ratio-and-margin-refresh]
---

I run a solo cafe and need my monthly menu cost ratio and margin refresh for two iced drinks across Dine-in and Delivery app channels.

Monthly ingredient price changes:
- Espresso beans: increased from 22,000 KRW/kg to 28,000 KRW/kg (18g dose per cup for both drinks)
- Oat milk: increased from 3,200 KRW/L to 3,800 KRW/L (200ml per cup for Iced Cafe Latte; none for Iced Americano)

Menu prices and stated channel costs:
- Iced Cafe Latte: Dine-in 4,500 KRW; Delivery app 5,000 KRW
- Iced Americano: Dine-in 3,500 KRW; Delivery app 4,000 KRW
- Packaging: cup+lid 180 KRW for every order; delivery carrier 350 KRW added on Delivery app orders
- Delivery app platform+PG fee: 12.8% of the Delivery app selling price

Bean grinder trim/purge loss, milk waste, dine-in card fees, VAT basis, water/ice cost, and monthly fixed rent are not specified, and no POS sales volume data is attached.

Refresh the menu cost ratios (%), contribution margins, and won/%p deltas, recommend selling prices to hold a 30% target cost ratio, flag missing inputs, and quarantine any unrun POS breakeven checks.
