---
name: multi-speaker-podcast-script
description: Transform source documents, briefs, or research notes into a multi-speaker (2+ hosts or host-guest) conversational podcast dialogue script with distinct speaker roles, natural turn-taking and reaction beats, spoken-form number/unit/acronym adaptation plus pronunciation list, vendor-neutral 2026 TTS/audio formatting (Gemini Multi-Speaker TTS, NotebookLM/Gemini Notebook Audio Overview, ElevenLabs v3, OpenAI Audio), and mandatory Korean AI Basic Act Art. 31 synthetic audio disclosure. Use when creating 2+ speaker dialogue podcast scripts or multi-voice audio overviews. Not for single-speaker voiceover/narration scripts (voice-script-writing) or executing TTS synthesis pipelines (korean-tts-production).
metadata:
  tier: open
  level: L2
  domain: audio-production
  install: optional
  keywords: [podcast dialogue script, multi-speaker TTS, two-host script, Gemini Multi-Speaker, NotebookLM Audio Overview, spoken forms, AI Basic Act Art 31]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Multi-speaker podcast script

Convert source material into an engaging two-plus speaker conversational script written for the ear, with honest source grounding, spoken-form adaptation, engine-ready speaker structure, and mandatory AI transparency disclosures when synthesized.

Korean two-host turn-taking formulas, spoken-number pairs, and Art. 31 disclosure phrases are in `references/podcast-dialogue-2026.ko.md`.

## Source grounding & honesty boundaries

- Anchor all statistics, product specs, dates, and case details strictly in the user's supplied notes or brief; mark missing facts `[SOURCE_GAP: confirm before recording]` rather than inventing numbers or expert quotes.
- Label any runtime estimate clearly as an **estimated speaking duration** (e.g., `~6-7 Korean chars/sec` or `~2.5 English words/sec`, counting conversational pauses) rather than a measured master audio file length.
- Refuse impersonating a real living person's voice or cloning an unconsented real broadcaster/celebrity persona; use clearly synthetic or generic/consented host roles.

## Multi-speaker architecture (2+ voices)

Define distinct conversational roles upfront so dialogue sounds genuinely interactive rather than two voices reading split paragraphs:

- **Speaker roles**: pair complementary perspectives, e.g., **`Speaker 1` (Lead Explainer / Practitioner)** and **`Speaker 2` (Curious Skeptic / Audience Advocate)** — or named fictional/consented roles matching user preference (`Speaker 1:` / `Speaker 2:` labels preserved cleanly for multi-speaker TTS parsers).
- **Turn design for the ear**:
  - Keep individual speaking turns crisp (one focused idea or `1-3` breath-length sentences per turn; avoid monologue walls).
  - Weave natural oral transitions: brief curiosity hooks, clarifying pushbacks, everyday analogies, short affirmative backchannels (`right`, `wait—really?`), and verbal signposts linking segments.
- **Episode arc**:
  1. **Compliance & Hook Open (`0:00-0:45`)**: upfront AI-generated synthetic audio notice when targeting TTS/AI hosts, followed by a relatable listener question or counter-intuitive takeaway.
  2. **Segmented Deep Dive**: break complex material into `2-4` logical beats using spoken transitions rather than visual slide cues (`"as seen in the table below"`).
  3. **Actionable Recap & Sign-Off**: repeat the single highest-value takeaway once at the close and close cleanly without hallucinated sponsor links.

## Spoken-form adaptation & target engine export

Every number, unit, range, currency, percentage, date, and foreign acronym MUST be written directly in the **spoken form** matching the target language (no raw `3/4`, `%`, slashes, arrows, markdown tables inside spoken dialogue, or ambiguous numeric strings; Korean rules and examples in `references/podcast-dialogue-2026.ko.md`), paired with a compact **Pronunciation Ledger** for brand names, versions, or borrowed terms.

Format non-verbal beats cleanly according to the requested target engine (defaulting to a vendor-neutral portable format when unspecified):

- **Gemini Multi-Speaker TTS / Gemini Notebook (Audio Overview)**: deterministic `Speaker 1:` / `Speaker 2:` speaker IDs aligned with `speech_metadata`, plain spoken lines + optional concise cues (`<short pause>`, `<laugh>`), noting Google SynthID audio watermarking support.
- **ElevenLabs v3 / v4 Multi-Speaker**: clean speaker-assigned segments using natural-language inline tags (`[curious]`, `[chuckles]`, `[pause]`) instead of raw SSML `<break>` tags where v3 inline styling applies.
- **OpenAI Audio / Studio Human Voice Actors**: crisp `Speaker 1:` / `Speaker 2:` cues with beat notes (`[short pause]`, `[upbeat reaction]`, pronunciation footnotes).

## Mandatory 2026 AI audio disclosure

Whenever the script is designed for AI TTS, virtual hosts, or synthetic voice generation (Korean **AI Basic Act Art. 31**, enforced Jan 22, 2026):
- Include an explicit **spoken or upfront platform-caption synthetic audio disclosure** stating clearly that the voices/dialogue are AI-generated (exact Korean templates in `references/podcast-dialogue-2026.ko.md`) plus recommend preserving machine-readable audio provenance/watermarking where supported.

## Output checklist

1. **Production Brief Header**: host roles/stances, target tone, selected/compatible engine profile, and **estimated speaking duration** disclaimer.
2. **Disclosure & Provenance Block**: Korean AI Basic Act Art. 31 upfront synthetic-audio notice (spoken opening/closing line + description text).
3. **Full Multi-Speaker Script**: cleanly labeled `Speaker 1:` / `Speaker 2:` turns in pure spoken forms with oral backchannels, breath cadence, and inline pause/reaction markers.
4. **Pronunciation & Change Ledger**: spoken conversion table (`Original Token -> Spoken Form`), uncertain term pronunciation checks, and any `[SOURCE_GAP]` warnings.
