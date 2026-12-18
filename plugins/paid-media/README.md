# paid-media

## What it does

Performance ad creative brief structuring across Meta, TikTok, YouTube Shorts, and Search Display: maps funnel stage, 0-3s hook variants, primary value proposition, mandatory CTA and claim disclaimers, and safe-zone aspect ratios (9:16, 1:1, 4:5, 16:9), while flagging unstated CPA/ROAS targets or unverified claims as NEEDS CONFIRMATION and quarantining unrun ad-policy reviews and CTR benchmarks as NOT OBSERVED / NOT VERIFIED.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | untested | - |
| Codex CLI | yes | codex-cli 0.177.4 with gpt-6.3-astra (2026-12-18) |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install paid-media@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add paid-media@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `paid-ad-creative-brief-structurer` | multi-channel performance ad creative briefs across Meta, TikTok, YouTube Shorts, and Search Display with funnel stage, 0-3s hook variants, value propositions, CTA/claim disclaimers, safe-zone aspect ratios, NEEDS CONFIRMATION target/claim flags, and NOT OBSERVED / NOT VERIFIED policy and CTR quarantines |

## Failure mode

None. This plugin registers no hooks and runs no commands of its own. It cannot block, slow or interrupt anything.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None by the plugin. A skill that produces files writes them only where the user asks.

## Verify

Ask for something the plugin covers:

```
Structure a paid ad creative brief across Meta, TikTok, YouTube Shorts, and Search Display for our new product launch, flagging missing CPA/ROAS targets and unverified claims.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/paid-media`). Codex scores, measured 2026-12-18 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `multi-channel-launch-creative-brief` | paid-ad-creative-brief-structurer | 0.00 | 1.00 | 2/2 | 2026-12-18 |

## License

MIT
