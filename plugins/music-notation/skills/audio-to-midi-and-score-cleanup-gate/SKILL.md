---
name: audio-to-midi-and-score-cleanup-gate
description: Gate post-transcription audio-to-MIDI and MusicXML cleanup against micro-note transient ghosts, sustained-note rest fragmentation, destructive rigid-grid quantization of tuplets and rubato, sustain pedal CC64 duration baking, and voice/hand-split crossovers. Use when reviewing or cleaning raw audio-to-MIDI exports before engraving or score delivery. Not for monophonic f0 pitch tracking, chord symbol labeling, or signing off without A/B playback and onset envelope checks.
metadata:
  tier: open
  level: L3
  domain: music-notation
  install: optional
  keywords: [audio-to-midi, midi-cleanup, quantization, tuplets, cc64, sustain-pedal, ghost-notes, voice-separation, musicxml]
  output-license: the user's own MIDI files and engraved scores; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Audio-to-MIDI and score cleanup gate

Raw audio-to-MIDI exports carry transient ghost artifacts, fragmented sustained notes, crushed tuplets under naive quantization, and damper resonance baked into note durations. Gate every cleanup pass against timing, pedal, and voice-split integrity before engraving.

## Check steps

1. **Prune transient ghost notes (`<15 ms`) and low-velocity artifacts.**
   - Scan note events for sub-15 ms durations, velocity outliers (for example velocity `<= 12` hammer/fret clicks, bow scratches, or sympathetic string pings), and zero-gap double triggers on a single pitch.
   - Verify whether an ultra-short event is an intended grace note/staccatissimo or a transient artifact before deleting.
2. **Heal sustained-note fragmentation into tied-plus-micro-rest shards.**
   - Inspect repeated same-pitch notes separated by tiny gaps (`10-40 ms` micro-rests) caused by amplitude dips or vibrato zero-crossings during held tones.
   - Merge accidental gap shards into clean sustained/tied notation without erasing deliberate repeated articulations (verified against raw onset envelope).
3. **Protect `3:2` tuplets and rubato from naive rigid-grid quantization.**
   - Reject uniform 16th-note or 8th-note hard quantization across passages containing `3:2` triplets, quintuplets, or expressive rubato.
   - Flag distorted tuplet patterns such as three triplet eighths crushed into `dotted-16th + 16th + 8th` or `16th + 16th + 8th`, and require beat-aligned tempo-map / tuplet-aware quantization.
4. **Separate `CC64` sustain pedal / damper resonance from true key-down duration.**
   - Flag polyphonic piano/guitar notes stretched into multi-bar overlapping durations (`4-8+` beats) where sustain pedal `CC64 >= 64` or room resonance masked note-off boundaries.
   - Extract damper pedal markings (`CC64` on/off lanes) separately from written rhythmic note values so overlapping harmonic rings do not clutter ties and voices.
5. **Audit polyphonic voice and hand-split crossovers.**
   - Inspect split points (such as fixed `C4` middle-C splitting) where inner voices cross between left/right piano staves or guitar strings, creating unreadable ledger lines or broken voice-1/voice-2 beams.

## Failure modes and verification quarantine

- **Ghost-note clutter**: Unfiltered `5-15 ms` transients generate 64th-note rests and unreadable grace-note clusters.
- **Tuplet destruction**: Hard 16th-grid quantization silently warps `3:2` triplets into uneven dotted-16th + 16th rhythms.
- **Pedal-baked overlaps**: Damper sustain turned into raw MIDI note lengths produces impossible held chords across barlines.
- **Strict verification quarantine**: Mark raw audio onset envelope comparison and A/B audio-vs-MIDI/score playback as `NOT VERIFIED` or `NOT OBSERVED` whenever those artifacts were not supplied. Never certify a cleaned MIDI or MusicXML score as faithful to the performance on event tables alone.

## Output contract

Provide:
1. A structured gate table with columns: `Check`, `Observed MIDI/Score State`, `Defect Class`, `Status` (`PASS` / `FAIL` / `NOT VERIFIED`), and `Required Cleanup`.
2. Specific cleanup rules (ghost-note duration/velocity gate, micro-rest merge threshold, tuplet/tempo-map preservation, `CC64` separation, voice/staff reassignment) anchored only to observed event data.
3. Explicit quarantine of missing A/B audio-MIDI playback and onset-envelope checks as `NOT VERIFIED`, holding final engraving signoff until completed.
