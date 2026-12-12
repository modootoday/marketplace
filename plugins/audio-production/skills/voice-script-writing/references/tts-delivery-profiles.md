# TTS Delivery Profiles (2026 Vendor-Neutral Guide)

Choose the delivery notation that matches the target voice engine or human voice-over workflow. Never mix incompatible tag formats in one script.

## 1. Neural Inline Audio Tags Profile (e.g., ElevenLabs v3+)

- **Inline bracketed cues**: place natural-language tags immediately *before* the phrase they modify (`[whispers]`, `[curious]`, `[excited]`, `[sighs]`, `[clears throat]`).
- **Pauses without SSML**: ElevenLabs v3 does **not** support SSML `<break>` tags. Control timing with punctuation (`...` for hesitation/trailing pause, `—` for sharp beat) or short pacing tags (`[slow]`, `[fast]`).
- **Restraint**: limit to at most one audio tag per emotional beat; tagging every clause destabilizes prosody.
- **Voice fit & pronunciation**: pick a base voice whose natural timbre matches the script mood, and keep proper-noun phonetic/IPA hints on a separate pronunciation sheet.

## 2. SSML Engine Profile (Standard Neural / Broadcast TTS)

- Wrap explicit pauses (`<break time="350ms"/>`), key emphasis (`<emphasis>`), and lexicon hints (`<phoneme>` / `<sub alias="...">`) only where the engine's SSML dialect supports them.
- Validate XML tags before delivery so unescaped `&` or `<` characters do not break synthesis.

## 3. Human Voice-Over Profile

- Use clean line breaks for short breath pauses, blank lines for beat transitions, and at most one emphasized word per sentence.
- Supply the estimated speaking rate (Korean ~6-7 chars/sec calm pace; English ~2.5 words/sec) and note that timing stays an estimate until recorded audio exists.
