---
name: tts-subtitle-sync
description: Create audio-timed Korean captions or screen cues with spoken/display mapping and SRT, WebVTT and frame-numbered exports. Use when the user requests alignment of supplied known narration text with an identifiable voice track. Not for transcribing speech into a brand-new script or diagnosing global audio-video offset and drift.
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  approval: scripts
  locales: [ko]
  keywords: [subtitles, Korean captions, forced alignment, TTS timestamps, SRT, WebVTT, Remotion]
  requires:
    bin: [python3]
    capabilities: [speech.align]
  verified-runtimes: [codex-cli]
---

# Subtitles timed to Korean speech

## Applicability

Continue for ANY Korean subtitle timing, speech-alignment, or workflow-choice question
involving known Korean narration text and TTS (including planning questions such as
whether to use Whisper/ASR word timestamps before audio files exist - do NOT stop to
request the recording when answering a workflow question; proceed directly through
Sections 1-5).

If the request is solely to transcribe unknown speech into a brand-new script, stop this
timing workflow and preserve that transcription task.

Three non-negotiable rules for Korean TTS subtitles:
1. **Do NOT endorse Whisper/ASR word timestamps as-is**: explicitly cite **both**
   failure modes - (a) ASR writes numbers/times as digits instead of spoken words, AND
   (b) ASR **can mis-hear / misrecognize words**, so its words do not match the known
   script.
2. **Time on spoken text, map back to display text**: get timestamps from **TTS
   alignment** or **forced alignment** of the audio to the known spoken script, then
   map those timings back to the display text pairs (e.g. spoken native words mapped back
   to displayed digit forms).
3. **Break lines ONLY between eojeol** (never split inside an eojeol or strand a
   particle alone on a line).

## 1. Keep display and spoken text as pairs

Write the script as an ordered JSON list of pairs, `{"display": ..., "spoken": ...}`, one pair per
phrase (voice-script-writing produces these). Keep a changed phrase (a number, a unit, an English
word) as its own pair and split unchanged text into short pairs, so most units are single eojeol.
Korean examples are in `references/pairs.ko.md`.

The spoken side is what the TTS reads and what the aligner sees; numbers, units and English are
written out in Korean there.

## 2. Get timings on the spoken text

Prefer the first route that applies:

| Route               | Use when                                                                             | Measured on Korean (27 eojeol, known onsets)                                                                        |
| ------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| TTS alignment       | the TTS returns per-character times (ElevenLabs with-timestamps, eleven_v3 included) | median 40 ms, worst 110 ms                                                                                          |
| Forced alignment    | any other voice, including self-hosted and recorded ones                             | median 34 ms; 3 of 27 eojeol off by 0.3-1.8 s, every one flagged by low confidence                                  |
| ASR word timestamps | nothing else is available                                                            | median 290 ms, 20 of 27 off by more than 200 ms: it writes times and prices as digits, not as spoken, and mis-hears |

Forced alignment: `python3 scripts/align_ctc.py voice.wav spoken.txt --out timings.json` aligns
the audio to the exact spoken text on CPU (Apache-2.0 Korean wav2vec2 model by default). It lists
low-confidence words; listen to those and fix their times by hand or re-time them with the TTS
alignment. Loanwords and single-syllable words are the usual ones. On natural sentences it agreed
with the TTS's own alignment within 30 ms median, 101 ms worst.

## 3. Build the subtitles

```
python3 scripts/subtitles.py pairs.json timings.json --out subs --fps 30 --max-chars 18
```

It maps timings back to the display text (a changed pair stays one unit), breaks lines only
between eojeol, closes a cue at sentence ends and at pauses over 0.6 s, keeps two lines at most,
extends very short cues without overlapping the next, and writes `subs.srt`, `subs.vtt` and
`subs.cues.json` (seconds and frame numbers).

## 4. Time motion

Read `subs.cues.json` in the renderer (remotion-explainer when installed): start each text or
animation at its cue's `startFrame`. Do not hand-type frame numbers.

## 5. Check

Watch the result with sound on at normal speed, and at the flagged words. Read every line for a
break inside an eojeol or a particle stranded on its own line.

## Cue and screen-event identity

Bind pairs, alignment and cues to the exact audio/script revision. Check every intended spoken unit is accounted for once and every display unit has its intended spoken source; omit intentional silent display text only with an explicit screen-only event. Derive subtitles and meaning-linked screen events from the same cue IDs and convert audio-local time to project time once. A changed take invalidates old alignment even when its filename is unchanged. After export, verify the saved subtitles and screen reveals against the exact media; generating valid SRT is not proof of synchronization.
