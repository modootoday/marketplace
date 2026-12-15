# quant-trading

## What it does

Audit pandas, polars, VectorBT, and Zipline quantitative trading backtests for future-bar lookahead leakage, non-point-in-time fundamental joins, survivorship bias, zero-cost fill assumptions, and non-purged overlapping splits.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | 0.177.4 (`gpt-6.3-astra`), 2026-12-15 (see Verify) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install quant-trading@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add quant-trading@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `backtest-lookahead-and-survivorship-bias-audit` | pandas, polars, VectorBT, and Zipline backtest audits for full-sample lookahead scaling, non-lagged same-bar close fills, non-point-in-time fundamental `merge_asof` joins lacking `filing_date` lag, active-only survivorship bias, zero-fee/zero-slippage assumptions, and non-purged overlapping CV splits |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow
or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Audit this pandas backtest script that normalizes z-scores over the full close column, joins fundamentals on period_end, fills signals on the same bar close, and uses current S&P 500 constituents with 0 bps fees.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/quant-trading`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `pit-join-lookahead-survivorship-and-slippage` | backtest-lookahead-and-survivorship-bias-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
