# social-carousel

## What it does

Carousel posts and card news from copy to files: slide-by-slide copy with a hook and one call to action, slides rendered from HTML at platform sizes, and Korean card news for Naver with the post text around it.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | yes | 0.173.0 with gpt-6.2-sol (`card-news-naver`) and 0.179.0 with gpt-6.3-astra (`carousel-copy-structure`, `carousel-render-export`, 2026-12-30); see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Node and a headless browser library for rendering.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install social-carousel@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add social-carousel@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `carousel-copy-structure` | slide-by-slide carousel copy: hook, problem, value, summary and one call to action |
| skill | `carousel-render-export` | slides rendered from HTML at platform sizes, checked, and exported only after approval |
| skill | `card-news-naver` | Korean card news for Naver: one message per card, line breaks that keep words whole, and the post text that search reads |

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
Write the slide-by-slide copy for an Instagram carousel on storing coffee beans at home.
```

Korean requests work the same way; `evals/carousel-copy-beans/prompt.md` has one.

The plugin ships an eval suite (`claude plugin eval plugins/social-carousel --no-publish`). Measured
20261004 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `carousel-copy-beans` | carousel-copy-structure | 0.00 | 1.00 | 2 |
| `render-export-direct` | carousel-render-export | 0.00 | 1.00 | 2 |
| `tweet-not-carousel` | negative: the skill must not fire | 1.00 | 1.00 | 2 |
| `card-news-for-blog` | card-news-naver | 0.00 | 0.50 | 2 |

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

Codex scores, measured 20261212 with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `card-news-for-blog` | card-news-naver | 0.00 | 1.00 | 2 of 2 |

### Other runtimes

Codex CLI 0.179.0 (`gpt-6.3-astra` subject and judge, 2 runs per arm, 3 judge votes, `2026-12-30`):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `carousel-copy-beans` | carousel-copy-structure | 0.00 | 1.00 | 2/2 | 2026-12-30 |
| Codex CLI | gpt-6.3-astra | `render-export-direct` | carousel-render-export | 0.00 | 1.00 | 2/2 | 2026-12-30 |

## License

MIT
