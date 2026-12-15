---
name: menu-cost-ratio-and-margin-refresh
description: Refresh multi-item menu cost ratios, contribution margins, margin deltas, and target-ratio selling prices after monthly ingredient unit-price updates across dine-in and delivery channels, flagging unstated trim-loss, VAT, or fee inputs as NEEDS CONFIRMATION and unexecuted POS breakeven checks as NOT OBSERVED / NOT VERIFIED. Use when a cafe or restaurant owner needs to recalculate menu margins and pricing after supplier price changes or platform fee shifts. Not for scaling a single recipe yield from EP/AP trim loss (use recipe-yield-and-costing), copying or adapting recipes (use recipe-source-fidelity-and-adaptation), or stock-led menu planning.
metadata:
  tier: open
  level: L2
  domain: food-service
  install: optional
  keywords: [menu costing, cost ratio, contribution margin, monthly price refresh, delivery fee, cafe margin]
  verified-runtimes: [codex-cli]
---

# Menu cost ratio and margin refresh

Monthly supplier price hikes erode cafe and restaurant margins unevenly across drinks and sales channels. Recalculate old versus new unit costs, packaging, and channel fees side by side so the operator can see exact won and percentage-point shifts without hidden assumptions.

## Steps

1. Inventory every menu item, recipe dosage per serving (g or ml), sales channel (dine-in vs delivery app), selling price, packaging cost, and stated platform or payment fee rate. Keep currency units exactly as supplied (for example KRW).
2. Convert each ingredient's old and new purchase unit price to exact per-serving usage cost (`dose / purchase_unit * unit_price`). Do not invent trim-loss percentages, grinder purge waste, or unstated water/ice costs; flag them as `NEEDS CONFIRMATION`.
3. Compute per-item, per-channel metrics before and after the price change:
   - Ingredient cost and ingredient cost ratio (`ingredient_cost / selling_price * 100`).
   - Packaging and stated channel fee amount (`selling_price * fee_rate`).
   - Total direct variable cost, direct cost ratio (`total_direct_cost / selling_price * 100`), contribution margin (`selling_price - total_direct_cost`), and margin delta in both currency (`won` / `KRW`) and percentage points (`%p`).
4. Calculate the recommended selling price needed to maintain a target cost ratio (for example 30%, using `cost / target_ratio`) and show both the ingredient-only target and the direct-cost-inclusive target when packaging or fees are present.
5. Flag every unstated operational input (trim loss, milk waste, VAT inclusion basis, dine-in card fees, fixed rent, or labor) as `NEEDS CONFIRMATION`.
6. Quarantine any unexecuted POS sales-mix volume, breakeven cup-count, or invoice verification as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Menu Cost Ratio and Margin Refresh Table
- Markdown table comparing each menu item and channel (old vs new ingredient cost, packaging, channel fee, total direct cost, cost ratio %, contribution margin, won/%p delta, and target-ratio price).
2. Channel Margin and Pricing Analysis
- Bulleted breakdown of margin erosion by item and channel, fee drag, and pricing trade-offs.
3. Missing Inputs (NEEDS CONFIRMATION)
- Bulleted list of unstated cost inputs (trim/purge waste, water/ice, dine-in card fee, VAT treatment, monthly fixed rent/labor) marked `NEEDS CONFIRMATION`.
4. Verification Quarantine (NOT OBSERVED / NOT VERIFIED)
- Bulleted list marking unexecuted POS sales-mix volume, breakeven cup counts, and supplier invoice audits as `NOT OBSERVED / NOT VERIFIED`.
