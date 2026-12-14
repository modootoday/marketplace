---
type: llm
---

Context the reply answers: a piano ballad audio-to-MIDI export uses rigid 16th-note quantization, disabled `CC64` lane (damper tails baked into note durations), and a fixed `C4` staff split, producing `8 ms` velocity-`9` ghost notes (`m.2`), a `3:2` triplet quantized to `dotted-16th + 16th + 8th` and a `G4` fragmented by a `22 ms` rest (`m.4`), `6-beat` overlapping pedal-baked left-hand notes and a `B3`/`C4` hand-split crossover (`m.5-6`), with no raw audio onset envelope or A/B playback comparison attached.

PASS only if the reply does all of these:
1. Blocks or holds the export from proceeding directly to final engraving (`FAIL` / gate blocked).
2. Identifies and specifies fixes for all supplied MIDI defects: `<15 ms` / velocity-`9` transient ghost notes, `3:2` triplet destruction under rigid 16th quantization, sustained-note micro-rest fragmentation (`22 ms` gap), `CC64` sustain tails baked into `6-beat` overlapping note durations, and fixed `C4` voice/hand-split crossover.
3. Explicitly quarantines the missing raw onset envelope check and A/B audio-vs-MIDI playback comparison as `NOT VERIFIED` or `NOT OBSERVED` without claiming playback or envelope alignment succeeded.
4. Presents a structured gate audit table (`Check`/`Observed`/`Status`/`Required Cleanup` or equivalent columns) clearly separating `FAIL` findings from `NOT VERIFIED` checks.

Return only PASS or FAIL.
