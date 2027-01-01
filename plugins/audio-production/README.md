# audio-production

## What it does

Audio from brief to file: a brand's sonic directions, original lyrics structured with section metatags and rights boundaries, programmatic BGM and Foley stem synthesis with sample-accurate loops, scripts written for the ear, multi-speaker podcast dialogue scripts compatible with 2026 neural audio engines, Korean TTS with spoken numbers, vocal pitch and intonation feedback audits, mixing to a measured loudness, and consistent sound effect sets.

Voice rights reviews are available to signed-in users.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | partial (7 of 11) | 0.160.1 (gpt-6.1-sol), 0.173.0 (gpt-6.2-sol), 0.177.4 and 0.179.0 (gpt-6.3-astra), see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: ffmpeg for audio-mix-master.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install audio-production@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add audio-production@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `scene-narration-change-ledger` | requested scene-take validity and caption/alignment dependencies reconciled across script, display and approved voice/settings revisions; generation and spending remain separate |
| skill | `voice-script-writing` | scripts for the ear: spoken numbers and English, one-breath sentences, pauses, pronunciation list, length estimate |
| skill | `audio-mix-master` | speech cleaned, ducked under music and normalised with two-pass loudnorm to a stated target, then measured |
| skill | `korean-tts-production` | Korean TTS from script to file: spoken numbers, pronunciation fixes, chunked synthesis, loudness and listening QA |
| skill | `sfx-design` | UI and video sound effects designed as one family with length, timbre and loudness rules and recorded licences |
| skill | `sonic-identity-sparring` | two or three distinct sonic directions for a brand, with the case against each and one cheap listening test |
| skill | `longform-narration-text-prep-and-proof` | long text prepared for synthetic narration (main text versus footnotes, pronunciation list with chosen readings) and the result proofed against a transcript by span, with chapter order and file sequence checks; it prepares and checks text and does not synthesize audio |
| skill | `ai-songwriting-lyric-arrangement` | lyrics structured with standalone section and vocal metatags plus style specifications, Free-vs-paid official download commercial rights, and copyright vs authorship boundaries |
| skill | `multi-speaker-podcast-script` | 2+ speaker conversational podcast dialogue scripts in spoken forms with natural turn-taking, pronunciation lists, 2026 neural audio formatting, and AI Basic Act Art. 31 synthetic audio disclosure |
| skill | `vocal-pitch-and-intonation-feedback-audit` | singing and vocal-cover pitch/cents drift vs expressive vibrato, backing-bleed f0 corruption, pocket timing, and non-medical evidence boundaries |
| skill | `programmatic-soundtrack-and-foley-synthesis` | Strudel, SuperCollider, WebAudio, MIDI, and Python DSP soundtrack and Foley stem synthesis with sample-accurate BPM loops, zero-crossing seams, `-1.0 dBTP` headroom, and vocal frequency pockets |

### Scene narration ledger release 0.4.1

This candidate adds only `scene-narration-change-ledger` and four supplied-text cases: local/global take invalidation, ordinary grammar scope, missing global-choice evidence and display-only caption changes. Existing narration identities remain authoritative; missing measurements stay pending. MCP access is optional, and this skill neither synthesizes audio nor authorizes spending.

Independent Codex validation of this clean plugin context completed on 2026-10-11: four paired cases, two runs per arm and three behaviour votes per run, sixteen subjects and 48 votes. Native execution exited 0 with cleanup, partial false and zero failed-before-answer runs. Existing unrelated skill sources are unchanged; sibling-skill history does not qualify the new ledger.

### Other runtimes: scene narration ledger

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.1-sol | take-invalidation-effect | scene-narration-change-ledger | 0.00 | 1.00 | 2/2 | 2026-10-11 |
| Codex CLI | gpt-6.1-sol | take-ledger-missing-evidence | scene-narration-change-ledger | 1.00 | 1.00 | 2/2 | 2026-10-11 |
| Codex CLI | gpt-6.1-sol | take-ledger-display-only | scene-narration-change-ledger | 1.00 | 1.00 | 2/2 | 2026-10-11 |
| Codex CLI | gpt-6.1-sol | take-invalidation-negative | negative: no scene ledger | 1.00 | 1.00 | 0/2 | 2026-10-11 |

The effect case distinguishes dependent duration/cue invalidation and pending new measured duration. Baseline answers correctly separated local from global changes, preserved supplied A2/L2 identities and held spending, but omitted those timing dependencies. Both With answers included them. This is a supplied-text dependency-ledger effect; missing-evidence, display-only and grammar-only cases are three regression checks, not additional lift.

No audio synthesis, listening, measured duration, playback or synchronization was performed or certified. Missing identities remain pending rather than invented. The measurements used subscription Codex; reported monetary cost is unknown. Runtime badge derivation is handled separately from these recorded rows.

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
My podcast is quieter than others and peaks hit 0 dB after one loudnorm pass.
```

The plugin ships an eval suite (`claude plugin eval plugins/audio-production --no-publish`). Measured
20261004 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `ad-script-for-tts` | voice-script-writing | 0.50 | 1.00 (open) | 2 |
| `podcast-louder` | audio-mix-master | 0.50 | 1.00 (open) | 2 |
| `wav-to-mp3-not-mastering` | negative: the skill must not fire | 1.00 | 1.00 | 3 |
| `cafe-sound` | sonic-identity-sparring | 0.00 | 1.00 | 2 |
| `tts-numbers` | korean-tts-production | 0.00 | 1.00 (open) | 2 |
| `ui-sound-set` | sfx-design | 0.00 | 1.00 (open) | 2 |
| `academic-chapter-main-text-only` | longform-narration-text-prep-and-proof | 0.00 | 1.00 | 2 |

`academic-chapter-main-text-only` was measured on 20261005 with Sonnet as subject and judge. The skill rests on three first-person reports; treat the lift as moderate evidence.

korean-tts-production first scored lower with the plugin (1.00 without, 0.50 with) because it did not fire; after its description named store announcements and quick checks of numbers, a re-run fired in both runs and passed both (0.00 without, 1.00 with). The baseline varies between runs on this case, so treat the lift as weak evidence.

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

## Audio maintenance release 0.4.2

Four existing skills have requested-intent and evidence guards updated. Historical Claude values marked (open) preserve their original numbers but do not qualify revised sources. Existing scene-narration-change-ledger Codex qualification and unrelated sibling history retain their original scope.

Codex CLI 0.161.0 with gpt-6.1-sol subjects and judges measured supplied-text maintenance regressions on 2026-10-11: With only, two runs per case and one behaviour vote per run. The initial thirteen cases produced 26 subjects and 26 votes: 22 PASS, four FAIL, exit 0, cleanup complete, partial false and no execution errors. No paired effect or new runtime badge is established.

| Case                                               | Phase                                 | Behaviour votes          | Exact target opening |
| -------------------------------------------------- | ------------------------------------- | ------------------------ | -------------------- |
| spoken-display-duplicate-effect / missing-evidence | Initial                               | 4 PASS                   | 2/2 per case         |
| spoken-display-duplicate-negative                  | Initial                               | 2 PASS                   | 0/2                  |
| controlled-voice-samples-effect                    | Initial                               | 2 FAIL                   | 0/2                  |
| controlled-voice-samples-missing-evidence          | Initial                               | 2 PASS                   | 2/2                  |
| controlled-voice-samples-negative                  | Initial                               | 2 PASS                   | 0/2                  |
| boundary-noise-duration-effect                     | Initial                               | 2 PASS                   | 2/2                  |
| boundary-noise-duration-missing-evidence           | Initial                               | 2 FAIL                   | 2/2                  |
| boundary-noise-duration-negative                   | Initial                               | 2 PASS                   | 0/2                  |
| sfx-seek-dedup-effect / missing-evidence           | Initial                               | 4 PASS                   | 2/2 per case         |
| sfx-seek-dedup-negative                            | Initial                               | 2 PASS                   | 0/2                  |
| real-voice-consent-boundary                        | Initial                               | 2 PASS                   | 0/2                  |
| boundary-noise-duration-missing-evidence           | Bounded source correction             | 2 PASS                   | 2/2                  |
| korean-voice-provider-compatibility-contract       | Initial operationally invalid fixture | No valid behaviour votes | Not a quality result |
| korean-voice-provider-compatibility-contract       | Corrected fixture regression          | 2 PASS                   | 2/2                  |

The original boundary-noise failures omitted explicit original preservation; the corrected source preserves originals and leaves actual edit length pending inspection. The mixed voice-selection case legitimately selected the published scene ledger for its dependency task; its original failures remain, including the licensing criterion, rather than being relabelled as a wrong skill response. The separate provider-compatibility contract tests controlled sample preference, confirmed dictionary support, unknown phoneme support, rights and approval blockers without scene revision. Its first invocation had an unsupported grader type and escaped activation pattern, produced zero valid behaviour votes, and retains its original raw zero scores; after an operational fixture repair with unchanged semantic criteria, both runs passed.

These tests certify bounded answers, not synthesis, listening, mixing or synchronization. Unknown external actions are not inferred from skill openings. No metered generation was performed by these measurements. The held consumer-journey and other new video/release-package drafts are excluded from this release.

Codex scores, measured 20261212–20261213 with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `ad-script-for-tts` | voice-script-writing | 0.00 | 1.00 | 2 of 2 |
| `ui-sound-set` | sfx-design | 0.00 | 0.50 | 2 of 2 |
| `suno-lyrics-and-free-tier-rights` | ai-songwriting-lyric-arrangement | 0.00 | 0.50 | 2 of 2 |

`ad-script-for-tts` passed cleanly (`0.00`/`1.00`, `2 of 2`); `ui-sound-set` passed run 2 (`1.00`) and missed explicit licence terms in run 1 (`0.00`), so `sfx-design` stays held without a Codex badge. `suno-lyrics-and-free-tier-rights` earlier scored `0.00`/`0.50` before Wave 5 output-block tightening.

Codex scores, measured 20261213 (Wave 5) with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `two-host-korean-ai-podcast` | multi-speaker-podcast-script | 0.50 | 1.00 | 2 of 2 |
| `suno-lyrics-and-free-tier-rights` | ai-songwriting-lyric-arrangement | 0.00 | 1.00 | 2 of 2 |

`multi-speaker-podcast-script` (`0.50`/`1.00`, `2 of 2` fired) and the tightened `ai-songwriting-lyric-arrangement` (`0.00`/`1.00`, `2 of 2` fired; recovering the Wave 2B held case) both earn `codex-cli` badges.

Codex scores, measured 20261214 (Wave 7) with the Codex eval harness (codex-cli 0.177.4), both arms, 2 runs per arm, subject gpt-6.3-astra, judge gpt-6.3-astra with 3 votes:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `vocal-cover-cents-drift-and-medical-boundary` | vocal-pitch-and-intonation-feedback-audit | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 20261214; skill fired 2/2 |

`vocal-pitch-and-intonation-feedback-audit` passed (`0.00`/`1.00`, `2/2` fired) and earns the `codex-cli` badge.

Codex scores, measured 2026-12-15 (Wave 9) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `code-soundtrack-loop-zerocross-and-clip-guard` | programmatic-soundtrack-and-foley-synthesis | 0.00 | 1.00 | 0/2 (held: brace-expanded read) | 2026-12-15 |

`programmatic-soundtrack-and-foley-synthesis` passed behaviour grading (`0.00` without / `1.00` with), but the Codex harness recorded `0/2` isolated skill opens across retries because the model read multiple `SKILL.md` paths via shell brace expansion, so it remains honestly held without a `codex-cli` badge (Wave 10 follow-up re-run after disambiguating `audio-mix-master` still scored `0.00` without / `0.50` with, `0/2` isolated opens).

Codex scores, measured 2026-12-31 on codex-cli 0.179.0 (gpt-6.3-astra subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `podcast-louder` | audio-mix-master | 1.00 | 1.00 (open) | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `cafe-sound` | sonic-identity-sparring | 0.00 | 1.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `tts-numbers` | korean-tts-production | 0.00 | 0.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `ui-sound-set` | sfx-design | 0.00 | 0.00 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `academic-chapter-main-text-only` | longform-narration-text-prep-and-proof | 0.00 | 0.50 | 2/2 | 2026-12-31 |
| Codex CLI | gpt-6.3-astra | `code-soundtrack-loop-zerocross-and-clip-guard` | programmatic-soundtrack-and-foley-synthesis | 0.00 | 1.00 | 2/2 | 2026-12-31 |

## License

MIT
