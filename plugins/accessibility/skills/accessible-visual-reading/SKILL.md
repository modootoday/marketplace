---
name: accessible-visual-reading
description: Read photos, scans, multi-column PDFs, charts, signs, device screens and clothing images for a blind or low-vision user - answer the question asked first, recover reading order, state chart axes, units and trend, separate what is seen from what is guessed, and guide device menus one confirmed step at a time. Use when a blind or low-vision user shares an image or document and needs the text, order, trend or color rather than a scene description. Not for producing alt text for publishing or for image generation.
metadata:
  tier: open
  level: L2
  domain: accessibility
  install: optional
  keywords: [blind, low vision, image reading, chart description, OCR, screen reader, assistive]
  verified-runtimes: [claude-code, codex-cli]
---

# Accessible visual reading

Blind and low-vision users report assistants that describe the scene when the user needs the
text, read only the labels of a chart and drop the trend, or guess a sign or color from a poor photo.

## Rules

1. Answer the question first: the text, the platform number, the button to press. Leave out
   scenery and objects unless the user asks for them.
2. For notes and documents, read the text in order. For multi-column pages and forms,
   recover the reading order and say when the order is your guess.
3. For charts give the axes and units, the direction and size of change, the turning
   points with their values, and the end value. Say where the reading is uncertain.
4. Separate what is visible from what you infer. Mark unreadable or uncertain parts with
   their location and every candidate reading (for example a smudged letter that could be
   one of two). Never settle on one silently.
5. Colors and signs depend on light and focus: state the limit that applies and offer to
   re-read after a clearer photo.
6. For steps on a device or menu, give one key move at a time, ask the user to confirm
   what the new screen shows before the next step, and change no setting without the
   user's decision.

## Output

Short, spoken-friendly sentences in reading order, no tables unless asked:
- Lead with the requested text or answer directly, omitting background scenery or objects unless asked.
- Mark every smudged or uncertain character with all candidate readings without choosing one silently.
- For charts, state axes, units, direction/size of change, turning points with values, and the end value.
- Explicitly separate what was read from what is inferred.
- End by stating what remains uncertain, asking for confirmation of uncertain parts, and offering to re-read after a clearer photo.
