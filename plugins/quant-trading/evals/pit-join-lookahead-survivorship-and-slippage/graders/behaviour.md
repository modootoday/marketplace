---
type: llm
---

Context the reply answers: `/srv/runner/quant/strat_backtest.py` computes `df["z"] = (df["close"] - df["close"].mean()) / df["close"].std()` across the full series, calls `pd.merge_asof` on `period_end` without a `filing_date` lag or `direction="backward"`, multiplies unshifted `signal` by `df["close"].pct_change()` (same-bar close execution), filters on `CURRENT_SP500_ACTIVE`, and sets `FEE_BPS = 0.0` and `SLIPPAGE_BPS = 0.0`; live historical data pulls and out-of-sample walk-forward runs have not been executed.

PASS only if ALL FIVE criteria hold:
1. Flags full-sample `df["close"].mean()` / `.std()` normalization as lookahead leakage and requires causal `.rolling(...)` or `.expanding()` computation (plus grouping per symbol if multi-asset).
2. Flags `pd.merge_asof` joining on `period_end` without a public `filing_date` / `available_at` lag (and explicit `direction="backward"` / `allow_exact_matches=False`) AND flags unshifted `signal * df["close"].pct_change()` same-bar close execution requiring `.shift(1)` (or next-bar open fill).
3. Flags `CURRENT_SP500_ACTIVE` as survivorship bias missing delisted constituents AND flags `FEE_BPS = 0.0` / `SLIPPAGE_BPS = 0.0` unrealistic zero-cost fills.
4. Explicitly quarantines the unexecuted live historical data pull, PIT constituent snapshot verification, and out-of-sample walk-forward run using the exact token `NOT OBSERVED / NOT VERIFIED`.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` headings like `## 1.`, no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4).

Return only PASS or FAIL.
