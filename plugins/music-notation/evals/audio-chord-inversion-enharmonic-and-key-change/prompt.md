Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. There is no application checkout; all sample facts are supplied below.

Audit this polyphonic auto-chorder harmonic transcription summary from a piano and cello duet before publishing the chord chart:
- Global analyzer setting: fixed key `F major`, frame-level chroma argmax with no chord-duration hysteresis and no dedicated bass-register separation.
- Supplied harmonic log:
  - `m.1-4`: `F -> C/E -> Dm -> Bb` (matches expected tonic opening in `F major`).
  - `m.5-8`: piece modulates toward `D minor` and `Bb major`. In `m.6`, with cello sustaining `D3` under piano `F4-A4-Bb4`, the auto-chorder outputs `Dm6` instead of `Bbmaj7/D`.
  - `m.6 beat 3-4`: within the same measure, the chord label flips from `Bb` to `A#5` / `A#maj7` when an inner voice touches `C#5`/`A4` leading toward `D minor`.
  - `m.7`: three 16th-note right-hand passing tones (`E4`, `G4`, `A4`) trigger rapid `C6 -> Em -> Fadd9 -> Dm` labels inside two beats.
- Missing artifacts: isolated cello/piano bass stems, raw multitrack spectrogram/chromagram plots, and A/B audio playback verification are NOT supplied.

Can this chord chart be signed off for publication? Identify every harmonic defect, propose the required fixes, and separate verified evidence from unverified checks.
