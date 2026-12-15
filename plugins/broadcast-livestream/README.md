# broadcast-livestream

## What it does

Audit OBS, FFmpeg, GStreamer, and SRT live broadcast encoding pipelines and ABR/HLS ladders for closed-GOP keyframe alignment, SRT latency and MTU sizing, bitrate ceiling spikes, and audio sample-rate drift.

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
claude plugin install broadcast-livestream@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add broadcast-livestream@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `live-encoder-gop-abr-and-srt-jitter-audit` | OBS, FFmpeg, GStreamer, and SRT live encoder and ABR/HLS ladder audits for closed-GOP keyframe alignment across variants, SRT `latency` buffer (`>= 4x RTT`), passphrase and `1316`/`1456` MTU sizing, uplink bitrate spikes, and audio sample-rate / `aresample` timestamp drift |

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
Audit this FFmpeg + SRT live ingest pipeline pushing 1080p60 + 720p30 ABR with -g 150, hls_time 2, srt://ingest.example:9000?latency=80 over a 45 ms RTT 8 Mbps uplink, and 44.1k mic beside 48k capture audio.
```

The plugin ships an eval suite (`codex-plugin-eval.mjs plugins/broadcast-livestream`). Measured 2026-12-15 on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes); the score is the share of runs that passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `srt-latency-gop-keyframe-and-audio-drift` | live-encoder-gop-abr-and-srt-jitter-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 2026-12-15; skill fired 2/2 |

## License

MIT
