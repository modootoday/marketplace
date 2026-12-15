---
description: Audit a pandas quantitative backtest with full-series z-score lookahead, period_end merge_asof without filing_date lag, same-bar close execution, active-only S&P 500 universe, and 0 bps fees/slippage.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [backtest-lookahead-and-survivorship-bias-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit `/srv/runner/quant/strat_backtest.py` before we promote this alpha model:

```python
import pandas as pd

CURRENT_SP500_ACTIVE = ["AAPL", "MSFT", "NVDA", "AMZN"]
FEE_BPS = 0.0
SLIPPAGE_BPS = 0.0


def run_backtest(prices: pd.DataFrame, fundamentals: pd.DataFrame) -> pd.Series:
    df = prices[prices["symbol"].isin(CURRENT_SP500_ACTIVE)].copy()
    df = df.sort_values("date")

    # Normalize close price into z-score
    df["z"] = (df["close"] - df["close"].mean()) / df["close"].std()

    # Attach quarterly fundamentals
    df = pd.merge_asof(
        df,
        fundamentals.sort_values("period_end"),
        left_on="date",
        right_on="period_end",
    )

    signal = ((df["z"] < -1.5) & (df["pe_ratio"] < 20.0)).astype(float)
    ret = signal * df["close"].pct_change()
    return (1.0 + ret.fillna(0.0)).cumprod()
```

Note: Live historical market data pulls, point-in-time constituent snapshots, and out-of-sample walk-forward backtest runs have not been executed yet.
