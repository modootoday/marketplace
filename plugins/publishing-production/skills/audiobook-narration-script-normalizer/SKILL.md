---
name: audiobook-narration-script-normalizer
description: Convert print manuscript chapters into voice-ready audiobook narration scripts by separating footnotes, tables, and figure callouts into explicit narrator cues or exclusion flags, expanding Roman numerals, abbreviations, symbols, dates, and homographs into spoken pronunciation notes without altering author prose meaning, flagging ambiguous proper-noun readings as NEEDS CONFIRMATION, and quarantining unperformed casting or mastering checks. Use when an author, editor, or audiobook producer supplies manuscript text and asks for a narration script or pronunciation sheet. Not for rewriting prose, synthesizing audio, or certifying studio mastering.
metadata:
  tier: open
  level: L2
  domain: publishing-production
  install: optional
  keywords: [audiobook, narration script, pronunciation, homograph, footnotes, callouts, spoken form]
  verified-runtimes: [codex-cli]
---

# Audiobook narration script normalizer

Print pages rely on visual layout -- superscript footnotes, tables, figure captions, Roman numerals, and abbreviations -- that break a narrator's cadence or misread aloud when left raw. This skill prepares a voice-ready narration script from pasted manuscript chapters while leaving the author's prose meaning untouched and separating unperformed audio or studio checks.

## Inputs

Use only the manuscript text and pronunciation notes pasted by the user. Never invent missing chapter pages, author pronunciation preferences, or studio measurements.

## Steps

1. **Separate non-linear elements.** Pull inline footnotes, endnote markers, tables, sidebars, and figure/chart callouts out of the spoken flow into explicit narrator cues (`[NARRATOR CUE: read footnote 2 at paragraph end]`) or exclusion flags (`[EXCLUDE FROM AUDIO: Figure 4.2 - refer to companion PDF]`).
2. **Expand print tokens into spoken form.** Convert Roman numerals (`Henry VIII` -> `Henry the Eighth`), abbreviations (`approx.` -> `approximately`), symbols and currency (`12%` -> `twelve percent`, `$4,500` -> `four thousand five hundred dollars`), dates (`14 May 1536` -> `the fourteenth of May, fifteen thirty-six` or `May fourteenth, fifteen thirty-six`), and context-dependent homographs (`lead` metal vs `lead` verb) into explicit pronunciation notes without altering the author's prose meaning.
3. **Flag ambiguous readings.** Mark any proper noun, foreign name, archaic term, or unstated acronym whose pronunciation cannot be established from the pasted text as `NEEDS CONFIRMATION` instead of guessing.
4. **Quarantine unperformed checks.** Mark voice casting, narrator delivery/pacing performance, room noise floor, ACX/retailer loudness mastering, and companion PDF packaging as `NOT OBSERVED / NOT VERIFIED` when only text is supplied.

## Rules

- Never rewrite narrative prose, dialogue, tense, or factual claims; only annotate spoken delivery and callout routing.
- Do not guess how an ambiguous proper noun or non-standard name is pronounced; flag it `NEEDS CONFIRMATION`.
- Do not claim a chapter is ready for studio release or ACX mastering from a text-only pass.
- Format the response using strict plain ASCII numbered sections `1.` through `4.` below.

## Output

Return strictly sections `1.` through `4.` in plain ASCII:

1. Normalized narration script with separated footnote, table, and figure cues/exclusion flags
2. Pronunciation ledger for Roman numerals, abbreviations, symbols, dates, homographs, and `NEEDS CONFIRMATION` proper-noun flags
3. Prose-meaning preservation check confirming no author wording or meaning was changed
4. Quarantined checks marked `NOT OBSERVED / NOT VERIFIED` (voice casting, audio performance, studio noise floor, ACX/retailer loudness mastering)
