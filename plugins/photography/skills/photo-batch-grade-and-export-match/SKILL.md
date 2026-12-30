---
name: photo-batch-grade-and-export-match
description: Plan and verify a batch grade, film look or RAW-development tool from the settings and logs the photographer supplies - white, skin and exposure continuity compared per scene with intended lighting differences kept, preview checked against export for colour space, clipping and resolution, input files mapped one to one to outputs with unopened files listed, and style approval left to the photographer on a sample. Use when a look is applied to a batch, a tool is built for non-standard RAW or DNG files, or preview and export differ. Not for culling and not for generating images.
metadata:
  tier: open
  level: L3
  domain: photography
  install: optional
  keywords: [batch grading, white balance, DNG, RAW export, film look, preview versus export]
  locales: [ko]
  verified-runtimes: [claude-code, codex-cli]
---

# Photo batch grade and export match

Two photographers report a style trained on finished photos fighting scene lighting, and a
home-built tool for non-standard RAW files whose result worked on one machine only. This skill
plans and checks; it does not edit or generate images, and it works from the numbers, logs and
file lists the user supplies.

## Steps

1. Group the files by scene and lighting (indoor tungsten, daylight, mixed). Continuity is
   judged inside a scene: white, skin tone and exposure should agree there. Never prescribe
   one global white balance, temperature, or tint across scenes whose light differs on purpose
   (for example warm indoor tungsten vs. outdoor daylight); list those intended lighting
   differences as kept.
2. Prefer a base profile that carries only exposure and white balance, with the look applied
   after it, so a scene correction does not fight the style. Ask which adjustments are the look.
3. Preview versus export: compare the preview and the exported file on colour space and ICC
   profile for the delivery target (e.g., `sRGB` for web vs. `Display P3` or `Adobe RGB`
   for print), clipped highlight and shadow share, resolution and bit depth. Report every
   mismatch with both values; "looks the same" is not a check. When clipping was measured on
   the preview only, explicitly mark export clipping as **unverified**.
4. File mapping: check both gaps separately — (a) `input - decoded` failed or unopened files
   (named individually or by count) and (b) `decoded - output` silently dropped files. Whenever
   decoded count exceeds output count, explicitly flag the gap and ask for a one-to-one
   input-to-output filename mapping to identify the missing outputs. Never report the full
   input count as processed when the log shows fewer, and explicitly declare the batch **not
   ready to deliver** until every failed and missing file is resolved.
5. A tool that runs on the user's machine is not shown to run on another. Explicitly state
   which environment was verified (only the user's reported machine) and that portability
   elsewhere is unverified.
6. Treat **photographer approval of a sample from each scene as a hard prerequisite before
   running the full batch**. Explicitly list (or ask the pipeline/photographer to output a
   ranked list of) the frames with the largest colour or exposure deviation from the look
   for manual review — keep this largest-deviation list distinct from failed/unopened files.
   Korean checklist items are in `references/batch-grade-checklist.ko.md`.

## Output

A scene table (scene, files, white and skin note, exposure note, kept difference), a
preview-versus-export table (explicitly marking unverified export clipping), the input-to-output
mapping with both `input - decoded` failures and any `decoded - output` gap plus a clear "not
ready to deliver" call, the sample the photographer must approve, the ranked largest-deviation
list, and the environment-portability caveat alongside what was not verified.
