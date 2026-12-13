# agent-prompt-discipline

## What it does

Says what belongs in the system prompt of an agent that calls tools, and what to
leave out, pairing every rule with the symptom it prevents.

## Runtime support

| Runtime     | Supported | Measured on |
| ----------- | --------- | ----------- |
| Claude Code | yes       | 2.1.251     |
| Codex CLI   | yes       | 0.173.0 (gpt-6.2-sol, `review-invoice-agent-prompt`) |
| Grok CLI    | yes       | 1.0.13      |
| Gemini CLI  | yes       | 0.57.0      |

Skills are the one surface all four runtimes load, and this plugin ships nothing
else, so it works everywhere without a runtime-specific path.

## Install

```
claude plugin marketplace add modootoday/marketplace
claude plugin install agent-prompt-discipline@modootoday
```

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add agent-prompt-discipline@modootoday
```

```
grok plugin marketplace add modootoday/marketplace
grok plugin install agent-prompt-discipline --trust
```

Gemini CLI: clone the repository and
`gemini extensions link <repo>/plugins/agent-prompt-discipline --consent`.

No hooks, so nothing needs trusting and nothing runs on your machine. Restart
the session to pick up the skill.

## What it registers

| Kind  | Name                | Covers                                                     |
| ----- | ------------------- | ---------------------------------------------------------- |
| skill | `prompt-discipline` | eleven rules, each with the failure it prevents             |

## Failure mode

None. No hooks, no commands, nothing to block or slow.

## Configuration and how to disable

No configuration. Disable it the way your runtime disables plugins.

## Data written

None. No files, no network.

## Verify

Ask your agent which skills it has; `prompt-discipline` should be listed. If it
is not, restart the session.

Then use it on a prompt you already have: for each line, name the symptom that
appears without it. Lines with no symptom are the ones to delete, and that
exercise is the whole point.

The plugin ships an eval suite (`claude plugin eval plugins/agent-prompt-discipline --no-publish`). Measured
20261004 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `review-invoice-agent-prompt` | prompt-discipline | 0.0 | 1.0 | 2 |
| `signature-in-prompt` | prompt-discipline | 0.5 | 1.0 | 2 |
| `sql-question-not-prompt` | negative: the skill must not fire | 1.0 | 1.0 | 2 |

A case that already passes without the plugin stays in the suite to catch a regression, not as evidence that the skill helps.

Codex scores, measured 20261213 with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `review-invoice-agent-prompt` | prompt-discipline | 0.00 | 1.00 | 2 of 2 |

## Security

It is a skill: text the model reads. It runs nothing, reads no file and opens no
connection, so it adds no attack surface of its own.

The surface it talks about is real, though. A system prompt is not a private
place: it reaches the provider, it is often echoed back when a model is asked to
explain itself, and it survives in transcripts and logs. Credentials, hostnames
and internal identifiers put there are disclosed, not configured.

A model can be talked into repeating its instructions. Write the prompt as if the
person on the other side will read it, because sometimes they will.

## License

MIT
