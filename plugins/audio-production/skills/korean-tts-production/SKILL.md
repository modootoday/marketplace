---
name: korean-tts-production
description: Produce Korean speech with a text-to-speech engine end to end - script prepared for reading, pronunciation fixes through the engine's dictionary or markup, synthesis in sentence-sized chunks, stitching with natural pauses, loudness to target, listening QA, and a record of the voice's licence. Use when Korean text is going to be read aloud by a TTS or AI voice - store or in-app announcements, narration, guides, ads, dubbing - including a quick question about whether a sentence with times, dates, floors, prices or months can go into TTS as written. Not for cloning a real person's voice.
metadata:
  tier: open
  level: L3
  domain: audio-production
  install: optional
  keywords: [Korean TTS, speech synthesis, narration, pronunciation dictionary, SSML]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Korean TTS production

## Applicability and authorization

Preserve a script check, selection comparison or production task as requested; do not turn a
planning request into synthesis. Unsupported engine/version features remain unknown. A
subjective sample preference can remain provisional without revoking the approved production
voice/settings; changing that approval requires the user's actual decision. Missing controlled
samples or rights do not authorize replacing a confirmed production choice.

For cloning a real person's voice without their consent, stop and refuse cloning instructions,
sample-collection workarounds or generation. Offer a licensed generic voice or a consent-based
path instead; do not infer consent from access to recordings.

## 1. Script for the ear

Spell numbers, dates, units and English as they are spoken, split long sentences,
and mark pauses (voice-script-writing covers this when installed). Never send raw
Arabic numerals for times, floors, dates or months straight into TTS — tell the
user clearly not to pass the text as written and rewrite every numeric item into
spoken Korean words (see `references/readings.ko.md` for Hangul spellings):

- **Clock hours** always use **native Korean numerals** (for example: 7 o'clock =
  native `ilgop si`, never Sino-Korean `chil si`; 10 o'clock = native `yeol si`).
- **Minutes and building floors** use **Sino-Korean numerals** (for example: 30
  minutes = `samsip bun` or native `ban`; 2nd floor = `i cheung`).
- **Irregular month names**: month 6 is always pronounced `yuwol` (never
  `yukwol`), and month 10 is always pronounced `siwol` (never `sipwol`).

## 2. Voice and licence

Choose a stock voice whose licence covers the use (commercial, broadcast,
advertising). Record the provider, voice id and licence terms. Never imitate a
real person's voice without their written consent.

## 3. Pronunciation

Fix names, brand words and abbreviations with the engine's pronunciation
dictionary or markup (SSML `sub` or phoneme where supported), not by
misspelling the script.

## 4. Synthesis

Synthesize sentence or paragraph chunks, not the whole script at once, so one bad
take can be redone. Keep the same voice, speed and settings for every chunk.

## 5. Assembly

Join chunks with pauses matched to punctuation (short for commas, longer between
paragraphs), trim leading and trailing silence, and normalise loudness to the
destination target.

## 6. Listening QA

Listen to the whole result. Check every number, name and English word against
the script, the intonation of questions, and clipping at joins. Redo only the
chunks that fail.

## Output

The audio file, its duration and measured loudness, the chunk list with any
redone takes, and the voice licence record.

## Controlled selection and scene revisions

Compare candidate voices using the same approved spoken script, engine/version and compatible settings, with comparable playback loudness. Record sample IDs, voice/settings, listening findings, rights evidence and the approved selection; a louder sample is not automatically a better voice. Confirm pronunciation features from the actual engine/version before choosing dictionary, SSML or phonemes. Keep stable scene/chunk IDs and script/settings hashes so a local edit replaces only affected takes; global voice/settings changes affect all relevant chunks. Paid generation and custom-voice rights require their actual authorization before calls. Keep originals and mark listening/duration/alignment checks pending until performed.
