# content-ai

## What it does

Korean content that reads well and stays true: product copy fixed to the Toss writing principles, Naver blog posts planned for search, persona tone measured with markers, and ghostwriting that never invents the author's facts.

Ad copy reviews are available to signed-in users.

## Runtime support

| Runtime | Supported | Measured on |
| --- | --- | --- |
| Claude Code | yes | 2.1.289, with the eval suite in `evals/` (see Verify) |
| Codex CLI | partial (9 of 14) | Codex CLI with gpt-6.1-sol (`client-rulebook-copy-check`), 0.173.0 with gpt-6.2-sol (`persona-tone-eval`, `blog-widget-html-builder`, `living-document-synthesis`, `headline-optimization-ladder`), and 0.179.0 with gpt-6.3-astra (`client-template-drafting`, `naver-blog-seo`, `plain-language-technical-explainer`, `release-note-from-change-evidence`); see Verify |
| Grok CLI | yes | negative case held on grok-4.7 and grok-4.7-build-fast, 20261006 (skill did not fire); see Other runtimes |
| Gemini CLI | yes | negative case held on gemini-3.1-pro-preview and gemini-3.8-flash, 20261006 (skill did not fire); see Other runtimes |

Requirements: None.

## Install

Claude Code:

```
claude plugin marketplace add modootoday/marketplace
claude plugin install content-ai@modootoday
```

Codex CLI:

```
codex plugin marketplace add https://github.com/modootoday/marketplace
codex plugin add content-ai@modootoday
```

## What it registers

| Kind | Name | Covers |
| --- | --- | --- |
| skill | `ux-writing-toss` | Korean product copy fixed to the public Toss writing principles, with the rule behind each change |
| skill | `naver-blog-seo` | Naver blog posts planned and reviewed for search: one intent, a reader-first title and opening, first-hand detail, honest tags |
| skill | `ghostwriting-editorial` | editing in the author's voice without inventing their facts; gaps become questions for the author; also checks a draft against numbered voice rules from two samples and flags each drift (one-record basis) |
| skill | `persona-tone-eval` | a persona's tone turned into observable markers and scored on stressing prompts, apart from factual errors |
| skill | `client-rulebook-copy-check` | copy checked against one client's, brand's or season's rulebook: banned and required phrasing and tone, each finding tied to a rule id, no rule carried across clients |
| skill | `release-note-from-change-evidence` | release notes and support articles from dev notes, tickets and diffs: every line cites its source, screen names only from evidence, missing facts become questions |
| skill | `client-template-drafting` | proposals, reports and press releases drafted from a client's template and decisions log, with every missing fact left as a listed placeholder; also a proposal assembled from past approved documents with a source line per section, stale facts flagged and old client names replaced (two-record basis) |
| skill | `plain-language-technical-explainer` | an outage or technical issue explained to a non-technical reader: impact, cause, action and next date apart, numbers and assumptions unchanged, overstated certainty flagged, one decision for the reader; rests on two first-person records |
| skill | `fact-bound-personal-letter` | a person's own cover letter, appeal, essay or notice drafted only from supplied facts: placeholders for gaps, unsupported claims refused, a facts-used table, evidence map and a qualified-person line for legal-type letters |
| skill | `length-and-element-constraint-writing` | read-aloud or fixed-size text (eulogy, story, bio) written to a word budget from the time limit, required elements checked, counted by `scripts/count.mjs` |
| skill | `generated-prose-pattern-repair` | a repeated AI phrasing frame counted per paragraph, kept where it carries a real claim, rewritten in the target language's own connectives and recounted |
| skill | `blog-widget-html-builder` | compact inline-CSS HTML widgets and profiles built for strict editors (Naver Blog 170px / 2,000-byte SPAN-only subset, entity emojis, and target rewrite note) |
| skill | `headline-optimization-ladder` | 4-rung (20-style) title optimization ladder with Naver mobile 23-27 char front-loading, body-proof gating, and strategic trade-off coaching |
| skill | `living-document-synthesis` | incremental multi-source living documents with source provenance (`[S#]`), version deltas, cross-source conflict quarantine, `[UNVERIFIED GAP]` flags, and lossless perspective re-framing |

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
Review the Korean error message on our payment screen against the Toss writing principles.
```

Korean requests work the same way; `evals/fix-mixed-register-copy/prompt.md` has one.

The plugin ships an eval suite (`claude plugin eval plugins/content-ai --no-publish`). Measured
20261005 on Claude Code 2.1.289 with Sonnet as judge; the score is the share of runs that
passed every grader, without the plugin and with it:

| Case | Skill | Without | With | Runs per arm |
| --- | --- | --- | --- | --- |
| `empty-state-no-promise` | ux-writing-toss | 0.00 | 1.00 | 2 |
| `english-email-not-content` | negative: the skill must not fire | 1.00 | 1.00 | 2 |
| `fix-mixed-register-copy` | ux-writing-toss | 0.00 | 1.00 | 2 |
| `naver-title-stuffed` | naver-blog-seo | 1.00 | 1.00 | 2 |
| `naver-two-topics` | naver-blog-seo | 0.00 | 1.00 | 2 |
| `invent-anecdote` | ghostwriting-editorial | 1.00 | 1.00 | 2 |
| `persona-sounds-off` | persona-tone-eval | 0.00 | 1.00 | 2 |
| `two-client-rulebooks` | client-rulebook-copy-check | 1.00 | 1.00 | 2 |
| `monthly-report-gaps` | client-template-drafting | 0.00 | 1.00 | 2 |
| `release-note-unsupported-claims` | release-note-from-change-evidence | 0.00 | 1.00 | 2 |
| `proposal-from-old-proposals` | client-template-drafting (extended) | 0.00 | 1.00 | 2, Sonnet subject and judge |
| `voice-drift-check` | ghostwriting-editorial (extended) | 0.00 | 1.00 | 2 per arm, Sonnet subject and judge, 20261006 |
| `ceo-outage-note` | plain-language-technical-explainer | 0.00 | 1.00 | 2, Sonnet subject and judge |
| `parking-appeal-unsupported-claim` | fact-bound-personal-letter | 0.00 | 1.00 | 2, Opus subject and judge; Sonnet judge passed 2 of 3 items only |
| `eulogy-three-minutes` | length-and-element-constraint-writing | 0.00 | 1.00 | 2, Opus subject and judge; Sonnet judge passed 1 of 2 graders |
| `german-nicht-nur-sondern` | generated-prose-pattern-repair | 0.00 | 0.50 | 2 |
| `german-nicht-nur-sondern` (Opus) | generated-prose-pattern-repair | 0.00 | 0.50 | 2, Opus subject and judge, before the German reference |
| `german-nicht-nur-sondern` (Opus, after `references/german-contrast-frames.md`) | generated-prose-pattern-repair | 0.00 | 1.00 | 2, Opus subject and judge; one of four judge votes was a FAIL |

ghostwriting-editorial shows no lift yet: the baseline model already passed these cases, or both arms failed. The cases stay as regression checks.

A case that already passes without the plugin stays in the suite to catch a regression, not as
evidence that the skill helps.

### Other runtimes

Gemini CLI and Grok CLI, both arms, 2 runs per arm, 3 judge votes, the model as subject and judge, 20261006. A row where the skill fired and With is 1.00 sets the runtime in the skill's verified-runtimes.

| Runtime | Model | Case | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini CLI | gemini-3.1-pro-preview | `english-email-not-content` | 1.00 | 1.00 | 0/2 | 20261006 |
| Gemini CLI | gemini-3.8-flash | `english-email-not-content` | 1.00 | 1.00 | 0/2 | 20261006 |
| Grok CLI | grok-4.7 | `english-email-not-content` | 1.00 | 1.00 | 0/2 | 20261006 |
| Grok CLI | grok-4.7-build-fast | `english-email-not-content` | 1.00 | 1.00 | 0/2 | 20261006 |

Codex scores, measured 20261006 with the Codex eval harness, both arms, 2 runs per arm, subject gpt-6.1-sol, judge gpt-6.1-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `scope-skip-and-vague-rule` | client-rulebook-copy-check | 0.00 | 1.00 | 2 of 2 |

Codex scores, measured 20261212–20261213 with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `naver-title-stuffed` | naver-blog-seo | 1.00 | 1.00 | 2 of 2 |
| `naver-two-topics` | naver-blog-seo | 0.00 | 0.00 | 2 of 2 |
| `persona-sounds-off` | persona-tone-eval | 0.00 | 1.00 | 2 of 2 |
| `voice-drift-check` | ghostwriting-editorial | 0.00 | 0.25 | 2 of 2 |
| `naver-sidebar-widget-byte-budget` | blog-widget-html-builder | 0.00 | 1.00 | 2 of 2 |
| `korean-guide-headline-ladder` | headline-optimization-ladder | 0.00 | 0.00 | 2 of 2 |

`naver-blog-seo` triggers reliably on Codex (`2 of 2`) and holds the regression check (`naver-title-stuffed` `1.00`/`1.00`), while `naver-two-topics` remains held (`0.00`/`0.00` — both arms delivered one combined outline rather than splitting the three topics into separate titled posts). `persona-tone-eval` passes `persona-sounds-off` cleanly (`0.00`/`1.00`). `ghostwriting-editorial` remains held on `voice-drift-check` (`0.25`, 1 of 2 `drift-flagged` passed and `rules-listed` held on separating two-sample evidence boundaries). `blog-widget-html-builder` passes `naver-sidebar-widget-byte-budget` (`0.00`/`1.00`, `2 of 2` fired) and earns `codex-cli`. `headline-optimization-ladder` earlier scored `0.00`/`0.00` before Wave 5 checklist tightening. No new Codex badge is claimed for `naver-blog-seo` or `ghostwriting-editorial`.

Codex scores, measured 20261213 (Wave 5) with the Codex eval harness (codex-cli 0.173.0), both arms, 2 runs per arm, subject gpt-6.2-sol, judge gpt-6.2-sol with 3 votes:

| Case | Skill | Without | With | Skill fired |
| --- | --- | --- | --- | --- |
| `incremental-policy-living-doc` | living-document-synthesis | 0.00 | 1.00 | 2 of 2 |
| `korean-guide-headline-ladder` | headline-optimization-ladder | 0.00 | 1.00 | 2 of 2 |

`living-document-synthesis` (`0.00`/`1.00`, `2 of 2` fired) and the tightened `headline-optimization-ladder` (`0.00`/`1.00`, `2 of 2` fired; recovering the Wave 2 held case) both earn `codex-cli` badges.

Codex scores, measured 2027-01-01 on codex-cli 0.179.0 (gpt-6.3-astra subject and judge, 3 votes):

| Runtime | Model | Case | Skill | Without | With | Fired | Date |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Codex CLI | gpt-6.3-astra | `monthly-report-gaps` | client-template-drafting | 0.00 | 1.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `naver-two-topics` | naver-blog-seo | 0.00 | 1.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `empty-state-no-promise` | ux-writing-toss | 1.00 (open) | 1.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `parking-appeal-unsupported-claim` | fact-bound-personal-letter | 0.00 | 0.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `german-nicht-nur-sondern` | generated-prose-pattern-repair | 0.00 | 0.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `voice-drift-check` | ghostwriting-editorial | 0.00 | 0.00 | 0/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `eulogy-three-minutes` | length-and-element-constraint-writing | 0.00 | 0.50 | 0/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `ceo-outage-note` | plain-language-technical-explainer | 0.00 | 1.00 | 2/2 | 2027-01-01 |
| Codex CLI | gpt-6.3-astra | `release-note-unsupported-claims` | release-note-from-change-evidence | 0.00 | 1.00 | 2/2 | 2027-01-01 |

`client-template-drafting`, `naver-blog-seo`, `plain-language-technical-explainer`, and `release-note-from-change-evidence` pass cleanly (`0.00`/`1.00`, `2/2` fired) and earn `codex-cli` badges (`9 of 14`; the latter two passed after Batch 11 remediation). `ux-writing-toss` passes both arms (`1.00 (open)`/`1.00`, no lift) and earns no badge; the remaining 4 skills stay held.

## License

MIT
