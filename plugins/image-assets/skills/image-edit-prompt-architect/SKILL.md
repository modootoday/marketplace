---
name: image-edit-prompt-architect
description: Build precision multi-part edit contracts for native multimodal image editing (such as Gemini Nano Banana 3, Flux, or GPT Image) specifying mask/localized boundaries, subject identity and brand locks, unmasked scene locks, lighting/contact-shadow integration, and C2PA/AI disclosure checks. Use when designing prompts for localized object replacement, background swaps, multi-turn character continuity, or product packaging preservation. Not for creating new studio product concepts from scratch (product-shot-direction) or Lightroom batch grading (photo-batch-grade-and-export-match).
metadata:
  tier: open
  level: L2
  domain: image-assets
  install: optional
  keywords: [image edit prompt, Nano Banana, Gemini image editing, identity lock, mask inpainting, brand preservation, C2PA]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Image edit prompt architect

Translate vague image-editing requests ("make the mug nicer", "put this person in Tokyo") into explicit, drift-resistant **5-Part Edit Contracts** that preserve unmasked pixels, subject identity, brand geometry, and realistic illumination.

Korean edit contract templates and checklists are in `references/edit-prompt-contract.ko.md`.

## Five-part Edit Contract framework

Never output a generic one-line edit prompt when preservation matters. Every edit specification must explicitly separate:

1. **Source of Truth**: designate the exact primary canvas image and reference input(s) (e.g., primary scene photo vs. `#1` reference asset).
2. **Allowed Edit (Delta Only)**: name ONLY what is permitted to change (e.g., "only inside the masked countertop region" or "only the wall background behind the subject").
3. **Identity & Brand Lock**: explicitly lock immutable attributes:
   - People/subjects: exact pixel fidelity for facial bone structure, age lines, expression, hair, skin texture, and wardrobe; include an anti-semantic-override clause ("adhere strictly to reference pixels; do not generalize age or facial structure from internal identity priors").
   - Products/brands: exact packaging silhouette, label typography spelling, HEX color codes (`#...`), and logo geometry ("do not re-typeset or warp label text").
4. **Scene & Camera Lock**: preserve framing, crop, focal-length perspective, horizon line, camera angle, pose, and all unmasked background surfaces untouched.
5. **Lighting & Integration Rule**: state whether existing scene light remains untouched or must adapt to a new setting via matched color temperature, rim wrap, ambient occlusion, and grounded contact shadows/reflections.

## Operational rules for multi-turn & transparent edits

- **One variable per turn**: when an edit combines background swap, relighting, and prop/droplet additions, split it into ordered sequential turns (Turn 1 -> Turn 2 -> Turn 3) and explicitly state the reason: **changing one variable per turn prevents cumulative label distortion and identity drift**.
- **Mask / annotation guidance**: clarify when to supply a binary mask, bounding box, or crisp color callout vs. semantic object segmentation.
- **Background extraction**: specify explicit alpha/layer isolation rather than crude backdrop whitening when transparent deliverables are required.
- **Commercial provenance & AI Basic Act check**: remind the operator to **retain machine-readable C2PA Content Credentials provenance metadata** across exports AND attach a **visible AI-generated/altered asset disclosure** (such as Korean AI Basic Act Art. 31 / advertising rules) for commercial distribution.

## Output

1. **Edit risk diagnosis**: identify drift risks (text/logo warping, facial drift, contact-shadow mismatch, multi-change overload).
2. **Copy-ready 5-Part Edit Contract prompt** (formatted cleanly with explicit `Source of Truth`, `Allowed Edit`, `Identity/Brand Lock`, `Scene Lock`, and `Lighting & Integration` clauses; split into sequential turns if multi-change).
3. **Inspection checklist after generation**: include an explicit verification list covering (a) exact letter-by-letter spelling of label typography and HEX color accuracy, (b) unmasked boundary edges compared against the original image, (c) physical contact shadows and lighting wrap, and (d) explicit C2PA metadata retention + visible AI disclosure check.
