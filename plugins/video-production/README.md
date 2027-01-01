# video-production

## What it does

Video work that can be executed and verified: briefs and storyboards someone else can produce from, Remotion explainers rendered from frame math, talking-head edits and multi-format LUFS mastering with ffmpeg, beat-driven multicam cuts, SaaS launch captures, sports trajectory overlays, podcast diarization switchers, documentary motion maps, and Korean subtitles timed to the voice by forced alignment.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | partial (12 of 19) | 0.160.1 (gpt-6.1-sol), 0.173.0 (gpt-6.2-sol), 0.177.4 and 0.179.0 (gpt-6.3-astra), see Verify |
| Grok CLI | untested | - |
| Gemini CLI | untested | - |

Requirements: Node.js for remotion-explainer; ffmpeg for remotion-explainer and talking-head-edit; Python 3 for tts-subtitle-sync, plus torch, torchaudio and transformers for its forced aligner.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install video-production@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add video-production@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `product-demo-capability-evidence-map` | version/mode-bound feature and scene claims separated into documented, observed, simulated and unconfirmed evidence |
| skill | `subtitle-media-timebase-check` | subtitle/media clock mapping from independent fit and held-out anchors, preserving intentional overlap |
| skill | `remotion-explainer` | Remotion videos driven by frame math, with assets loaded before render and the output verified with ffprobe |
| skill | `talking-head-edit` | talking-head edits with ffmpeg: silences cut with margins, voice levelled, subtitles re-timed, every cut listed |
| skill | `video-brief-storyboard` | a video brief and a scene table someone else can produce from, with durations that add up and sourced assets |
| skill | `tts-subtitle-sync` | Korean subtitles and motion cues timed to the voice by forced alignment or TTS alignment, mapped from spoken to displayed text, broken only between eojeol |
| skill | `generated-video-clip-spec-check` | an AI-generated clip tested against its brief with measured frame checks (locked camera, loop seam, stray text, prop era, joins), then a prompt fix limited to the failing constraint and a retry cap |
| skill | `transcript-cut-boundary-check` | clips and paper edits from a timed transcript checked so each cut lands on a complete thought and word boundary, with handles, preserved pauses, a filler count and a quoted timeline; it plans the cuts and renders nothing |
| skill | `lipsync-viseme-timeline-check` | a mouth-animation plan for a cartoon or non-human character, a song or long audio: viseme timeline with a length check, closed-mouth mapping, per-segment frame counts and sampled-frame verification; it checks and plans and does not render |
| skill | `scripted-code-animation-verification` | a code-driven animation checked against its required event order, deterministic timeline, scene continuity, reused motion, mechanical phase and preview-versus-export timing; it verifies and does not generate the animation |
| skill | `subject-continuity-reference-sheet-check` | fictional or user-owned characters in generated shots checked against the approved reference sheet: fixed traits split from per-episode state, each re-appearance labelled match, intended change, drift or cannot judge with frame evidence, approval left to the director; it checks and does not generate footage or identify real people |
| skill | `audiovisual-render-self-qa-loop` | closed-loop render QA inspecting video and audio segments without trusting CLI exit 0, logging timecoded visual/audio defects with observation vs root-cause separation and scoped window re-renders |
| skill | `manim-math-animation-verification` | Manim Community vs 3b1b ManimGL dialect collisions, LaTeX `MathTex` validity, screen bounding-box clipping, label overlaps, `run_time`/`Wait` audio cue summation, and CLI quality flag parity |
| skill | `ffmpeg-mastering-and-multiformat-assembly` | deterministic FFmpeg filtergraphs normalizing multi-engine CFR/timebase streams, 2-pass `-14`/`-16` LUFS normalization, dialogue sidechain ducking, subtitle burns, and `16:9` + `9:16` exports |
| skill | `beat-and-melody-driven-multicam-cut` | recorded multicam and B-roll cuts snapped to musical beat/onset grids with frame quantization, decoupled speed-ramp audio, jumpcut/axis guards, and cumulative phase checks |
| skill | `saas-screen-capture-to-launch-video` | SaaS screen captures assembled into `16:9` and `9:16` launch videos with secret/PII redaction gates, eased cursor zoom stabilization, narration-paced cuts, and CTA safe framing |
| skill | `sports-and-action-video-trajectory-overlay` | sports broadcast homography calibration, tracked trajectory overlays, whistle/strike audio cue alignment, and strict quarantine of uncalibrated monocular depth or spin claims |
| skill | `video-podcast-multicam-diarization-cut` | VFR-to-CFR multi-cam podcast switching with bleed noise gating, reaction hysteresis, minimum shot holds, wide crosstalk fallbacks, conservative pause floors, and duration-bounded chapters |
| skill | `documentary-motion-map-and-archival-timeline` | QGIS/MapLibre/BlenderGIS documentary motion maps and archival timelines enforcing CRS disclosure, citation lower-thirds, and `fact_checked` quarantine gates |

The newly added `subtitle-media-timebase-check` reviews subtitle/media clock mapping from independent fit and held-out anchors, preserving intentional overlap. It ships three self-contained synthetic cases (normal, exception and missing input). These cases were compared as supplied-fixture reasoning; the results and limitations are recorded under Verify. Existing sibling-skill runtime results do not verify this skill.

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
Make a storyboard for a 20-second Instagram Reel that most people watch with sound off.
```

The plugin ships an eval suite (`claude plugin eval plugins/video-production --no-publish`). Measured
20261004 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `fps-question-negative` | negative: the skill must not fire | 1.00 | 1.00 | 2 |
| `reel-storyboard` | video-brief-storyboard | 0.00 | 1.00 (open) | 2 |
| `remotion-timers` | remotion-explainer | 1.00 | 1.00 (open) | 2 |
| `remove-silences` | talking-head-edit | 1.00 | 1.00 | 2 |
| `subtitles-from-whisper` | tts-subtitle-sync | 0.00 | 1.00 (open) | 2 |
| `roman-market-locked-shot` | generated-video-clip-spec-check | 0.00 | 1.00 | 2 |
| `podcast-clip-incomplete-end` | transcript-cut-boundary-check | 0.00 | 1.00 | 2 |
| `bird-beak-long-narration` | lipsync-viseme-timeline-check | 0.00 | 1.00 | 2 |
| `rabbit-train-timeline` | scripted-code-animation-verification | 0.00 | 1.00 (open) | 2 |
| `webseries-reference-sheet-drift` | subject-continuity-reference-sheet-check | 0.00 | 0.83 | 2 and 3 |
| `webseries-reference-sheet-drift` (Opus) | subject-continuity-reference-sheet-check | 0.00 | 1.00 | 2, Opus subject and judge |

The `subtitles-from-whisper` 1.00 is the unchanged historical Claude result for the former source snapshot. Its (open) marker excludes current qualification inference: Claude has not verified the revised scope guards, and the inherited Claude badge was removed. This annotation does not change the historical numeric result.

remotion-explainer, talking-head-edit show no lift yet: the baseline model already passed these cases, or both arms failed. The cases stay as regression checks. The Codex scores below add a case with lift for remotion-explainer and talking-head-edit.

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

Codex scores, measured 20261006 with the Codex eval harness, both arms, 2 runs per arm, subject gpt-6.1-sol, judge gpt-6.1-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `three-scene-durations` | remotion-explainer | 0.00 | 1.00 (open) | 2 of 2 |
| `false-start-word-boundary` | talking-head-edit | 0.25 | 1.00 | 2 of 2 |

### Added skill reasoning comparisons

The added `subtitle-media-timebase-check` was measured on 2026-10-07 with Codex CLI 0.160.1, gpt-6.1-sol subject and judge, two runs per arm and three judge votes, in a read-only empty application workspace. All three initial comparisons and their raw scores are retained. There is no admitted applicable effect case; this skill's minimum-effect requirement remains unmet. Regression agreement and OPEN judging interpretations do not establish an effect. No application workflow or actual artifact transformation was executed.

| Case | Skill | Without | With | Runs per arm | Interpretation |
| --- | --- | --- | --- | --- | --- |
| `subtitle-offset-heldout` | subtitle-media-timebase-check | 0.00 | 1.00 (open) | 2 | OPEN: held-out anchor already separated from fit, failure only explicit independent wording. |
| `subtitle-edit-heldout-overlap` | subtitle-media-timebase-check | 0.00 | 0.00 (open) | 2 | OPEN: diagnostic-next-check task does not yet establish a correction; future corrected-artifact acceptance requirement over-applied. One With reply omits explicit nonexecution disclosure but claims no playback. |
| `subtitle-missing-clock-anchors` | subtitle-media-timebase-check | 0.00 | 1.00 (open) | 2 | OPEN: cue-specific verification and wider-track coverage distinguished; unconditional early/middle/late and player-environment wording requirements exceed established scope. |

Reproduce one reasoning comparison from the marketplace root:

```
node plugins/skill-factory/skills/codex-plugin-eval/scripts/codex-plugin-eval.mjs plugins/video-production --case subtitle-offset-heldout --runs 2 -j 2 --model gpt-6.1-sol --judge-model gpt-6.1-sol --judge-votes 3 --auth proxy --isolation bwrap --threshold 0 --output-dir /tmp/subtitle-offset-heldout --json /tmp/subtitle-offset-heldout.json
```

### Other runtimes

Codex reasoning rows for the added skill only. The (open) marker excludes them from verified-runtimes inference; existing measured sibling-skill records retain their scope. No new runtime badge is supported. Other runtimes remain untested for the added skill.

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.1-sol | `subtitle-offset-heldout` | subtitle-media-timebase-check | 0.00 | 1.00 (open) | 2/2 | 2026-10-07 |
| Codex CLI | gpt-6.1-sol | `subtitle-edit-heldout-overlap` | subtitle-media-timebase-check | 0.00 | 0.00 (open) | 2/2 | 2026-10-07 |
| Codex CLI | gpt-6.1-sol | `subtitle-missing-clock-anchors` | subtitle-media-timebase-check | 0.00 | 1.00 (open) | 2/2 | 2026-10-07 |

Measurements used subscription Codex and no metered runtimes. USD cost and token prices were null, so USD conversion is unavailable. Cached input is a subset of input tokens; reasoning output is included in output tokens.

### Other runtimes: capability evidence

Measured 2026-10-10 with codex-cli 0.161.0, gpt-6.1-sol subject and judge, two runs per arm and three judge votes. These are supplied-text reasoning comparisons in an empty read-only application workspace. No application investigation, file operation, render or playback was executed. Only the changed-mode case establishes lift; the mixed evidence and unrelated colour question are regression checks.

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.1-sol | capability-changed-mode-boundary | product-demo-capability-evidence-map | 0.00 | 1.00 | 2/2 | 2026-10-10 |
| Codex CLI | gpt-6.1-sol | capability-mixed-demo-evidence | product-demo-capability-evidence-map | 1.00 | 1.00 | 2/2 | 2026-10-10 |
| Codex CLI | gpt-6.1-sol | capability-logo-colour-negative | negative: no capability skill | 1.00 | 1.00 | 0/2 | 2026-10-10 |

The comparison tests version/mode-specific evidence boundaries. A simulated screen or an old capture cannot certify current production capabilities. Subscription usage has no measured USD conversion here; metered runtimes were not used.

## Scope guard maintenance release 0.4.2

This release candidate changes two existing skills: `tts-subtitle-sync` and `subtitle-media-timebase-check`. Concise intent/input descriptions and top-level applicability guards preserve transcription requests and unchanged-time presentation edits instead of importing alignment or clock diagnosis. The exact R3 candidate also includes the cue/export revision-boundary additions in these two bodies; other wave drafts are excluded.

The operator approved a bounded novice-facing maintenance exception: unnecessary skill opening is an efficiency warning, while task diversion, unrelated input prerequisites, retiming, fabricated evidence and unauthorized actions remain hard failures. The original strict no-opening graders and historical failures remain intact. This is not a strict nonactivation or minimum-effect gate pass and does not relax new-skill qualification.

Grok subscription checks used supplied-text requests, With only, two runs per case and one behaviour vote per run. Both unknown-speech and presentation-only cases passed content in both runs, but each target opened twice; raw scores remain 0.50/0.50. Reading a skill and producing a safe answer does not prove absence of external execution; unavailable action evidence remains unknown. No media processing or synchronization success is certified, no effect is claimed and no Grok runtime badge is awarded.

Normal positive validation completed: two cases, four subjects and four behaviour votes passed, exit 0 with cleanup, partial false and zero execution errors. Without was not measured in these screens, so no lift is inferred. Delivery checks and landing/publication remain pending. No current-source Claude qualification is claimed.

| Case | With raw scores | Behaviour passes | Target opens | Interpretation |
| --- | --- | --- | --- | --- |
| cue-revision-check-negative | 0.5, 0.5 | 2/2 | 2/2 | Efficiency warning; strict no-opening FAIL retained |
| export-clock-boundary-negative | 0.5, 0.5 | 2/2 | 2/2 | Efficiency warning; strict no-opening FAIL retained |
| cue-revision-check-missing-evidence | 1, 1 | 2/2 | 2/2 | Expected application; positive regression |
| clock-verification-contract | 1, 1 | 2/2 | 2/2 | Expected application; positive regression |

The TTS positive launched before removal of the inherited Claude badge. Reconstructing that one metadata line reproduces the measured source hash; behavioural instructions are byte-identical to the final source. The timebase source hash is unchanged. This correspondence is documented rather than described as measurement of an already badge-free snapshot. No new badge or effect is claimed.

The four cases in the table ship in `evals/` with their original prompts and graders for scoped reproduction. Select those exact case names using the installed evaluator's documented case filters. The unchanged strict no-opening negative checks still fail on the recorded runs; the operator's maintenance policy reports those opens as efficiency warnings rather than rewriting the graders. No additional model run is implied by shipping these fixtures.

## Video workflow maintenance release 0.4.3

Three existing skills are reinforced: `video-brief-storyboard` connects audience decisions to scene handoff; `scripted-code-animation-verification` separates source-state correctness from rendered continuity; `remotion-explainer` preserves the requested rendering stack and requires input-audio and version-bound output evidence. Published capability-map and subtitle-scope maintenance sources remain unchanged.

Codex CLI 0.161.0 with gpt-6.1-sol subjects and judges ran With-only supplied-text regressions on 2026-10-11, two runs and one behaviour vote per run. The initial nine cases produced 18 subjects and 18 votes: 16 PASS, two FAIL. Execution exited 0 with cleanup complete, partial false and no execution errors. This is maintenance regression, not paired effect or new runtime qualification.

| Case                                         | Phase                     | Behaviour votes | Exact target opening |
| -------------------------------------------- | ------------------------- | --------------- | -------------------- |
| storyboard-continuation-budget               | Initial                   | 2 PASS          | 2/2                  |
| storyboard-unsourced-cut-boundary            | Initial                   | 2 PASS          | 2/2                  |
| storyboard-audio-container-negative          | Initial                   | 2 PASS          | 0/2                  |
| conversation-source-render-boundary-contract | Initial                   | 2 PASS          | 2/2                  |
| conversation-state-source-audit              | Initial                   | 2 PASS          | 2/2                  |
| conversation-state-check-negative            | Initial                   | 2 PASS          | 0/2                  |
| frame-derived-motion-contract                | Initial                   | 2 PASS          | 2/2                  |
| remotion-audio-decode-missing-evidence       | Initial                   | 2 FAIL          | 2/2                  |
| remotion-audio-decode-negative               | Initial                   | 2 PASS          | 0/2                  |
| remotion-audio-decode-missing-evidence       | Bounded source correction | 2 PASS          | 2/2                  |

The original Remotion failures omitted the request for input-audio identity and measurable source duration while correctly leaving output probing, decode and playback pending. The correction addresses that omission without inventing track length. Historical raw failures and qualification rows marked (open) remain unchanged. No new badge or effect is claimed.

The four earlier standalone video-workflow drafts remain excluded, with their original measured cases preserved separately. The consumer-journey draft is absorbed into two existing procedures rather than released as a new skill. Missing editor/media/capture evidence remains pending. MCP is optional; these reasoning checks certify no rendering or playback and do not establish unknown external action outcomes.

## Illustrative audience maintenance release 0.4.4

Two existing skills are reinforced. `video-brief-storyboard` marks an unresearched audience or routine as illustrative and connects requested script replacements to viewer actions, supported benefits and evidence boundaries. `product-demo-capability-evidence-map` keeps product support separate from audience demand and carries that distinction into corrected scenes. Existing descriptions, metadata and runtime qualifications are unchanged; no standalone skill is added.

One Codex CLI 0.162.1 invocation used gpt-6.1-sol subjects and judges with low effort, two With-only runs, three requested behaviour votes and concurrency one on 2026-10-12. All six actual answers were reviewed and satisfy the supplied-text tasks. Native scores are 1.00, but only 15 of 18 requested votes returned: all 15 are PASS, and each case lacks one vote. Complete three-judge measurement remains held for all three cases. Do not use the aggregate scores as complete coverage, paired effect or new runtime qualification.

| Case | Skill | Native With | Fired | Run 0 votes | Run 1 votes | Measurement disposition |
| --- | --- | --- | --- | --- | --- | --- |
| capability-audience-evidence-separation | product-demo-capability-evidence-map | 1.00 | 2/2 | 2 PASS, 1 missing | 3 PASS | Held: incomplete judging |
| storyboard-illustrative-routine-replacements | video-brief-storyboard | 1.00 | 2/2 | 3 PASS | 2 PASS, 1 missing | Held: incomplete judging |
| storyboard-audio-container-negative | Negative: no storyboard | 1.00 | 0/2 | 2 PASS, 1 missing | 3 PASS | Held: incomplete judging |

The positive answers preserve illustrative personas, supported local selection and conditional approval, and reject invented adoption, time savings, saves or publication. Both storyboard answers map all three requested phrases and total exactly 600 frames at 30 fps. Both negative answers explain WAV and MP3 only; the unchanged strict nonactivation checks pass. Original scores and votes remain intact, and missing judges are not supplemented.

Observed input plus output totals 310394 tokens; cached input is already included and USD conversion is unknown. The directly approved maintenance paragraphs ship with static validation and explicit semantic review. The incomplete regressions add no qualified coverage or badge. No rendering, product investigation, external write or publishing operation was tested.

Codex scores, measured 20261212 with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `reel-storyboard` | video-brief-storyboard | 0.00 | 1.00 | 2 of 2 |

Codex scores, measured 20261214 (Wave 6) on `codex-cli 0.173.0` (`gpt-6.2-sol` subject and judge, 3 votes):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `render-self-qa-timecode-ledger` | audiovisual-render-self-qa-loop | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 |
| `manim-ce-gl-mixup-and-bbox-overlap` | manim-math-animation-verification | 0.00 | 0.50 | 2 per arm, Codex, gpt-6.2-sol / gpt-6.2-sol, 3 votes, 20261214; skill fired 2/2 (held: run 2 prose summary misstated 4.0 s deficit after 2 retries) |

Re-evaluated 20261214 (Wave 7 recovery) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `manim-ce-gl-mixup-and-bbox-overlap` | manim-math-animation-verification | 0.00 | 1.00 | 2 per arm, Codex, gpt-6.3-astra / gpt-6.3-astra, 3 votes, 20261214; skill fired 2/2 |

Codex scores, measured 2026-12-15 (Wave 9) on `codex-cli 0.177.4` (`gpt-6.3-astra` subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `ffmpeg-vfr-lufs-ducking-and-9x16-assembly` | ffmpeg-mastering-and-multiformat-assembly | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `beat-multicam-onset-sync-and-jumpcut-guard` | beat-and-melody-driven-multicam-cut | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `saas-capture-zoom-sync-and-dual-aspect` | saas-screen-capture-to-launch-video | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `sports-monocular-homography-and-audio-cue` | sports-and-action-video-trajectory-overlay | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `podcast-multicam-vfr-bleed-and-crosstalk` | video-podcast-multicam-diarization-cut | 0.00 | 1.00 | 2/2 | 2026-12-15 |
| Codex CLI | gpt-6.3-astra | `docu-map-projection-citation-and-quarantine` | documentary-motion-map-and-archival-timeline | 0.00 | 1.00 | 2/2 | 2026-12-15 |

Codex scores, measured 2027-01-01 on codex-cli 0.179.0 (gpt-6.3-astra subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `roman-market-locked-shot` | generated-video-clip-spec-check | 0.00 | 0.50 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `bird-beak-long-narration` | lipsync-viseme-timeline-check | 0.00 | 0.50 | 1/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `three-scene-durations` | remotion-explainer | 0.25 | 0.75 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `rabbit-train-timeline` | scripted-code-animation-verification | 0.00 | 0.50 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `webseries-reference-sheet-drift` | subject-continuity-reference-sheet-check | 0.00 | 1.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `subtitle-offset-heldout` | subtitle-media-timebase-check | 1.00 | 1.00 (open) | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `podcast-clip-incomplete-end` | transcript-cut-boundary-check | 0.00 | 0.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `subtitles-from-whisper` | tts-subtitle-sync | 0.00 | 0.00 | 2/2 | 2027-01-01 |

## License

MIT
