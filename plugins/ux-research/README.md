# ux-research

## What it does

Index interview transcripts by session, theme and timestamp with verbatim audited quotes, score SUS questionnaires with the scoring rule the user supplies, draw an information-architecture sitemap from a feature list, audit usability test videos for speech-versus-behavior hesitation and tone gaps, and build evidence-isolated competitor UX heuristic matrices.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | yes | 0.177.4, gpt-6.3-astra (`usability-video-hesitation-and-tone-audit`, `competitor-ux-heuristic-comparison-matrix`) and 0.179.0, gpt-6.3-astra (`ia-sitemap-diagram`, `interview-evidence-index`, `interview-sus-score`, 2026-12-30); see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Nothing is required.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install ux-research@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add ux-research@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `interview-sus-score` | System Usability Scale scores from raw sheets using the scoring rule you paste, with sheets validated, per-respondent arithmetic, mean, median and n scored; rests on 1 record |
| skill | `ia-sitemap-diagram` | a Mermaid sitemap derived from user tasks within a depth limit, a task-to-node table and open questions; a first draft untested with users; rests on 1 record |
| skill | `interview-evidence-index` | a session and theme index with timestamps, verbatim quotes only, and a quote audit that reports mismatches |
| skill | `usability-video-hesitation-and-tone-audit` | recorded usability video and audio transcripts aligned by timestamp to expose say-vs-do hesitation, backtracking, and tone shifts without clinical or cohort overreach |
| skill | `competitor-ux-heuristic-comparison-matrix` | Nielsen usability heuristic and task-flow comparison matrix across supplied competitor notes separating observed UI evidence from unverified flows and conversion claims |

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
Index this interview transcript by theme and give me the three strongest pain quotes with timestamps.
```

The plugin ships an eval suite (`claude plugin eval plugins/ux-research --no-publish`). Measured
20261005 on Claude Code 2.1.289 with Sonnet as subject and judge; the score is the share of runs
that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `verbatim-quotes-audit` | interview-evidence-index | 0.00 | 1.00 | 2 |
| `sus-score-five-sheets` | interview-sus-score | 0.00 | 1.00 | 2 |
| `ia-sitemap-six-features` | ia-sitemap-diagram | 0.00 | 1.00 | 2 |

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

Codex scores, measured 2026-12-14 (Wave 8) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `usability-video-say-vs-do-hesitation` | usability-video-hesitation-and-tone-audit | 0.00 | 1.00 | 2/2 | 2026-12-14 |
| Codex CLI | gpt-6.3-astra | `competitor-ux-heuristic-matrix` | competitor-ux-heuristic-comparison-matrix | 0.00 | 1.00 | 2/2 | 2026-12-19 |
| Codex CLI | gpt-6.3-astra | `ia-sitemap-six-features` | ia-sitemap-diagram | 0.00 | 1.00 | 2/2 | 2026-12-30 |
| Codex CLI | gpt-6.3-astra | `verbatim-quotes-audit` | interview-evidence-index | 0.00 | 1.00 | 2/2 | 2026-12-30 |
| Codex CLI | gpt-6.3-astra | `sus-score-five-sheets` | interview-sus-score | 0.00 | 1.00 | 2/2 | 2026-12-30 |

## License

MIT
