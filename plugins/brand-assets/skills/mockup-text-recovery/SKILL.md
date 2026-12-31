---
name: mockup-text-recovery
description: Recover the text, hierarchy and colours of an AI-generated mockup or ad image into a reviewable text block, marking every uncertain or garbled character, listing fonts only as candidates and never correcting a word silently. Use when someone has a client mockup or ad image (or a description of one) and needs the copy retyped into an editable layout. Not for generating or redrawing the image, for rebuilding the layout file, or for QA of a finished asset (use asset-qa-review).
metadata:
  tier: open
  level: L2
  domain: brand-design
  install: optional
  keywords: [mockup, ad image, text recovery, transcription, ocr, font candidates, editable layout]
  verified-runtimes: [claude-code, codex-cli]
---

# Mockup text recovery

AI-generated ad mockups often carry text that is nearly right: a letter swapped, a glyph
melted, a word that is not a word. Retyping from the image without marking those spots
puts the error into the editable file. This skill only reads what the user supplies (the
image they attach or their description of it); it never generates or redraws anything.

## Steps

1. Work strictly from what is supplied. When only a text description came with **no actual image**,
   state clearly that **none of the actual wording, layout, or styling could be verified against
   the original image**, never invent literal words/prices/separators not in the description, and
   mark **no** element as `certain` — label every item `from description — unverified against
   original image`.
2. Transcribe only text elements actually given (or seen in an attached image) in reading order.
   Mark confidence per element: `certain` **only** when directly read from an attached image, or
   `[?]` / `unverified` for anything uncertain or description-only. A garbled glyph or non-word is
   flagged as a defect (never correct it silently; propose a fix on a separate line for approval).
3. List the **layout hierarchy** explicitly in levels (e.g., headline, sub-line, offer/price badge,
   CTA, footer/handle), noting both **position** and **relative size** for every level.
4. Fonts (**strictly candidates only**): describe the observed style (e.g., high-contrast serif,
   rounded sans) and label any specific typeface name explicitly as a **candidate to check** —
   never state any font name as confirmed fact. State explicitly that the font can be confirmed
   only against the **source file or the client**.
5. Colours (**approximate/estimated only**): label every colour explicitly as approximate or
   estimated, never assumed official; state that **brand HEX values must come from the client or
   brand guide** (see `brand-token-kit`).
6. End with (a) **what could not be verified** and (b) a human checklist for comparing against the
   original image (each `[?]`, copy, font licences, dimensions/format). Never generate an image or
   offer to redraw it.

## Output

A transcript table (element, text, confidence, note), the hierarchy list, the font
candidates, the estimated colours, the flagged defects with a proposed fix each, and the
checklist. Say what could not be verified.
