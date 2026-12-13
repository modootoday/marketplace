---
name: sfx-design
description: Design a coherent set of timed interface or video sound effects with source rights and event playback checks. Use when the user requests action feedback, notification sounds or event-timed effects and stingers. Not for composing full background music tracks or speech-focused podcast mixing.
metadata:
  tier: open
  level: L3
  domain: audio-production
  install: optional
  keywords: [sound effects, UI sounds, notification sound, SFX design, sound library]
  locales: [ko]
---

# Sound effect sets

## Applicability

Enter only when timed action feedback or effect events are requested. For standalone music-
bed mood, selection or comparison, stop this workflow and preserve the music-only brief.
Do not add clicks, stingers, event maps or seek rules because music accompanies an app/video.
Missing sound files permit a design and validation plan, not claims of listening or playback.

Sounds that each sound fine can still make a product feel cheap together: one
loud click, one long chime, three different timbres. Design the set, not single
sounds.

## Decide which sounds exist

List events that need a sound and why (confirmation of an action the user cannot
see, an error that needs attention, a notification). Leave out sounds for things
the screen already shows clearly; every extra sound is noise after the tenth time.

## Rules for the family

- Length: UI sounds under about 300 ms; notifications under about 1.5 s.
- Pitch and timbre: one instrument family or synthesis patch; success rises,
  errors fall or stay flat.
- Loudness: match integrated and short-term loudness across the cue family with an
  objective loudness meter (target **LUFS / LKFS** or matched RMS loudness — never
  rely only on playback gain, peak ceilings, or judging by ear), quieter than speech,
  never clipping; leave headroom.
- Start instantly (no silence at the head) so they feel connected to the action.

## Sources and licences

Record for each sound whether it was recorded, synthesized, taken from a library
(with licence terms) or generated (with the tool's commercial-use terms).

## Generative SFX prompt formula (when generating assets)

Only when the user asks to generate new timed SFX assets (not on standalone music-only
briefs), keep each prompt under 450 characters with four physical parts:

- **Source + Material & weight + Action & order + Space/acoustics**: specify the exact
  object, its material density, sequential action verbs ("then"), and room/environment
  reverb, plus standard shorthands (`one-shot`, `impact`, `whoosh`, `ambience`, `loop`).
- **Duration & loop controls**: match target duration in seconds to the event length, and
  mark ambient beds as `seamless loop` when background looping is needed.
- Korean examples and a family check are in `references/sfx-prompt-checklist.ko.md`.

## Export

Short uncompressed or high-quality files for apps (WAV or the platform's
preferred format) plus compressed versions for the web; consistent sample rate.

## Test in context

Require both validation checks in every cue-set plan or review:

1. **Noisy real-world playback test**: play every cue repeatedly at real operating
   volume inside the real noisy environment (e.g., busy checkout counter, street noise,
   or overlapping speech) alongside the other cues in the family.
2. **Sound-off / muted test**: explicitly test the full user flow with device sound
   completely off / muted to verify visual feedback and critical alerts carry everything
   without audio.

## Event-bound playback

Map each sound to a stable event ID, timeline time, trigger semantics, asset hash, gain and license evidence. Specify whether scrubbing is silent, whether rewinding allows replay and how pause/resume cancels stale scheduled sounds. Do not fire effects merely because state was reconstructed after a seek or multiply one event across callbacks. Test repeated actions and scene joins against speech masking/peaks; missing playback evidence remains pending. Record the actual source/use terms: a free-download label alone does not settle commercial or attribution conditions.
