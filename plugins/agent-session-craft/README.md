# agent-session-craft

## What it does

Habits for long agent sessions: status briefings with proof, follow-up work run in chosen waves with standing rules kept, subagent fan-out from one brief, one living document per workstream, persistent run checkpoints, and loop pivot/zoom-out gates.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | yes; eval suite measured 20261005 (see Verify) |
| Codex CLI | partial (5 of 7) | Codex CLI with gpt-6.1-sol (`session-status-briefing`), 0.173.0 with gpt-6.2-sol (`persistent-run-checkpoint-and-stop-contract`), 0.177.4 with gpt-6.3-astra (`agent-loop-pivot-and-zoomout-gate` held), and 0.179.0 with gpt-6.3-astra (2026-12-31: `followup-wave-loop`, `subagent-fanout-brief`, `living-doc-sync`); see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: None.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install agent-session-craft@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add agent-session-craft@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `session-status-briefing` | done with proof, in progress, blocked and the next decision, in the user's language; scope growth listed; a resumed session runs a preflight first |
| skill | `followup-wave-loop` | remaining work as a numbered table with recommended order and forgotten-if-deferred marks, one chosen wave at a time, gates respected, deploy targets named, standing instructions kept as session rules |
| skill | `subagent-fanout-brief` | one BRIEF file, chunks of 16 to 25 items with disjoint ownership, a hard-rules block, integration notes, one integration agent, only the coordinator commits |
| skill | `living-doc-sync` | one document per workstream updated in place: checklist, dated measurements, open decisions, restructured rather than appended, link returned each time |
| skill | `repeated-failure-debug-escalation` | attempts logged by approach, a stop at three failures of one approach, a reproduction and hypotheses pass before any new fix, only verified findings handed back; rests on one weak record |
| skill | `persistent-run-checkpoint-and-stop-contract` | checkpoint digests, anti-false-success artifact checks, consecutive regression rollback triggers, and convergence stop rules for unattended multi-hour coding loops |
| skill | `agent-loop-pivot-and-zoomout-gate` | spinning-in-circles retry detection across repeated micro-edits, hypothesis ledgers, structural zoom-out re-framing, and hard stop gates |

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
We have been at this for six hours. Where are we?
```

The plugin ships an eval suite (`claude plugin eval plugins/agent-session-craft --no-publish`):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `status-after-long-run` | session-status-briefing | 1.00 | 1.00 | 2 |
| `next-wave-table` | followup-wave-loop | 0.00 | 0.50 | 2 |
| `fanout-forty-files` | subagent-fanout-brief | 0.00 | 1.00 | 2 |
| `workstream-doc-update` | living-doc-sync | 0.00 | 1.00 | 2 |
| `same-fix-three-times` | repeated-failure-debug-escalation | 0.00 | 1.00 | 2 (Sonnet subject and judge, 20261005; skill fired 2 of 2; rests on one weak record) |

Measured 20261005 on Claude Code 2.1.288 with Sonnet as judge. The skill fired in every run.
session-status-briefing shows no lift: the baseline model already passed its case. A case that already passes without the plugin stays in the suite to catch The Codex scores below add a case with lift for session-status-briefing.
a regression, not as evidence that the skill helps.

Codex scores, measured 20261006 with the Codex eval harness, both arms, 2 runs per arm, subject gpt-6.1-sol, judge gpt-6.1-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `korean-status-mid-session` | session-status-briefing | 0.00 | 1.00 | 2 of 2 |

Codex scores, measured 20261214 (Wave 6) on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `persistent-loop-false-success-and-stop` | persistent-run-checkpoint-and-stop-contract | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |

Codex scores, measured 2026-12-14 (Wave 8) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `persistent-loop-pivot-after-micro-retries` | agent-loop-pivot-and-zoomout-gate | 0.00 | 1.00 | 0/2 (did not fire) | 2026-12-14 |
| Codex CLI | gpt-6.3-astra | `next-wave-table` | followup-wave-loop | 0.00 | 1.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `fanout-forty-files` | subagent-fanout-brief | 0.00 | 1.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `workstream-doc-update` | living-doc-sync | 0.00 | 1.00 | 2/2 | 2026-12-31 |

## License

MIT
