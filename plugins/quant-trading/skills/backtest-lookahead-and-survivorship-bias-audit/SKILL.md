---
name: backtest-lookahead-and-survivorship-bias-audit
description: Audit pandas, polars, VectorBT, and Zipline quantitative trading backtests for future-bar lookahead leakage, non-point-in-time fundamental joins, survivorship bias, zero-slippage fill assumptions, and non-purged overlapping CV splits. Use when reviewing backtest scripts, signal pipelines, factor research, or walk-forward validation configs. Not for live exchange order-idempotency, kill-switch gates, or retail consumer trading-journal arithmetic.
metadata:
  tier: open
  level: L3
  domain: quant-trading
  install: optional
  keywords: [backtest, lookahead-bias, survivorship-bias, point-in-time, merge_asof, slippage, pandas, polars, vectorbt, zipline]
  output-license: "the user's own backtest scripts and research configs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Quantitative Backtest Lookahead and Survivorship Bias Audit

Quantitative backtests inflate Sharpe ratios and fail out-of-sample when feature scaling uses future bars, fundamental tables join on fiscal period end instead of filing availability, signals execute at the same bar close that generated them, delisted symbols are omitted from the universe, or transaction costs are zeroed out. Inspect every data join, signal alignment, universe source, cost model, and validation split strictly from supplied artifacts.

## Steps

1. **Audit feature scaling and signal-to-execution bar alignment (lookahead leakage).**
   - Flag any full-sample normalization (`df['col'].mean()`, `df['col'].std()`, `StandardScaler().fit_transform(df)`, whole-series quantiles, or unlagged `.bfill()`) computed across the entire dataset rather than strictly causal `.rolling(w, min_periods=...)` or `.expanding()` windows (and fit scalers only inside each training fold).
   - Flag non-lagged signal execution (`shift(0)` or `ret = signal * df['close'].pct_change()` without `.shift(1)`): a signal computed from bar `t` close cannot execute at bar `t` close. Require causal `.shift(1)` position alignment or explicit next-bar `open` execution with bar `t` signal.
   - Check VectorBT (`from_signals(..., accumulate=..., sl_stop=...)`) and Zipline (`Pipeline` factors, `order_target_percent` schedule timing) for intra-bar high/low peeking or same-bar close execution.
2. **Audit point-in-time (PIT) fundamental and macro joins.**
   - Inspect every `pd.merge_asof`, `pl.DataFrame.join_asof`, or SQL interval join pairing market bars with earnings, balance sheet, or macro releases.
   - Flag joins keyed on `period_end` / `fiscal_date` rather than public availability (`filing_date` / `available_at` / `accepted_datetime` + conservative publication lag).
   - Require explicit `direction='backward'` (never `'nearest'` or `'forward'`) and `allow_exact_matches=False` (or timestamped after-close availability) so an intraday or pre-close bar never sees an after-hours filing on the same date.
3. **Audit universe survivorship and corporate action integrity.**
   - Flag static active-only constituent lists (such as `CURRENT_SP500_ACTIVE`, current exchange listings, or index membership fetched at end-of-sample) that exclude delisted, bankrupt, acquired, or ticker-changed securities.
   - Require point-in-time constituent membership tables (`start_date`/`end_date` intervals), delisting return adjustments, and split/dividend-consistent price vs raw-volume handling.
4. **Audit transaction costs, slippage, capacity, and CV split hygiene.**
   - Flag `0` bps fee, `0` bps slippage, unclipped fill sizes ignoring bar volume participation limits, or unmodeled borrow/financing costs on shorts.
   - Flag standard K-fold or overlapping label splits without purging and embargo (`PurgedKFold` / embargo gap >= label horizon) or nested hyperparameter selection on the test period.

## Quarantine rules

- Never claim a strategy's out-of-sample Sharpe, drawdown, or alpha is validated by static code inspection alone.
- Whenever historical market data pulls, PIT fundamental vendor snapshots, or walk-forward / out-of-sample backtest runs were not executed in the observed artifacts, mark those runtime checks explicitly with `NOT OBSERVED / NOT VERIFIED`.
- State only observed line counts, symbols, formulas, and configuration values from the supplied files.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (stop output immediately after the final quarantine/command item inside section 4):

1. Findings Summary Table (ASCII table covering Check, Observed Defect, Impact, Severity, and Required Fix across lookahead scaling, PIT joins, signal-fill lag, survivorship bias, cost/slippage, and split hygiene).
2. Causal Signal and Point-in-Time Join Fixes (concrete code corrections for expanding/rolling scaling, `signal.shift(1)` or next-bar open execution, and `merge_asof(..., on='filing_date', direction='backward')`).
3. Universe, Cost Model, and Walk-Forward Corrections (point-in-time membership with delisted names, realistic fee/slippage/participation bps, and purged walk-forward validation).
4. Verification Boundary and Unrun Checks (explicit `NOT OBSERVED / NOT VERIFIED` list of every unexecuted historical data fetch, PIT table validation, and out-of-sample backtest run plus exact commands needed to verify).
