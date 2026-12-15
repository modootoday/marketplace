---
name: saas-screen-capture-to-launch-video
description: Audit or build raw SaaS browser-capture and Playwright-trace launch-video edit pipelines with a pre-crop PII and secret redaction gate, cursor-dwell stabilization and eased UI-target zoom keyframes, narration-beat padding before rapid clicks, and 16:9 plus 9:16 reframed crops that preserve tooltips and CTAs inside platform UI chrome. Use when auditing a SaaS launch-video edit pipeline, `.webm` screen recording, or Playwright capture/voiceover config for leaked tenant secrets, zoom target misses, rapid-click TTS overlaps, or 9:16 CTA cropping. Not for static React or Remotion programmatic code motion (remotion-explainer).
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [saas launch video, playwright trace, screen capture, pii redaction, cursor zoom, easing, narration padding, dual aspect]
  output-license: "the user's own video project, edit timelines, and rendered outputs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# SaaS Screen Capture to Launch Video

Turn raw browser recordings and Playwright action traces into legible, leak-free 16:9 and 9:16 launch videos synchronized to voiceover beats.

## Steps

1. Run a PII and demo-tenant secret redaction gate before any crop or zoom. Inspect the full capture resolution (not just zoomed regions) for real user emails, API keys (`sk_live_...`), session tokens, billing IDs, or production env badges in headers, URL bars, and network toasts. Mask or re-record with seeded synthetic fixtures before rendering any derivative crop so unzoomed frames or wide transitions never leak secrets.
2. Replace static wide shots and linear center zooms with target-tracked eased keyframes. Extract pointer coordinates, DOM bounding boxes, and click/hover events from the Playwright trace, smooth cursor jitter with dwell stabilization, and drive ease-in-out zoom/pan keyframes anchored to each active UI target (for example keeping toast alerts, dropdowns, and tooltips inside the safe viewport) so body copy never shrinks to unreadable 4px text.
3. Align edit pacing with narration-beat padding. Compare each action segment's screen hold against the corresponding TTS line duration; insert hold/freeze-tail padding or slow pre-click dwell whenever a click cut (`0.4s`) is shorter than its voiceover segment (`2.9s`) so speech never overlaps or clips across scene transitions.
4. Build 16:9 and 9:16 reframed exports inside platform UI chrome. Export the 16:9 master with safe margins, then generate the `1080x1920` vertical cut using per-scene target-centered crop paths (or stacked UI card + zoomed detail) inside platform UI chrome safe zones rather than a blind center crop that slices off right/left primary CTAs or floating tooltips.

## Quarantine rules

- Never claim PII/secret safety, target legibility, A/V narration sync, or zero UI clipping when redacted master frames, live playback QA, or 9:16 frame-boundary renders have not been executed.
- Mark unexecuted Playwright trace extractions, unrendered zoom/crop previews, and unverified live playback QA checks as `NOT OBSERVED / NOT VERIFIED`.
- Never infer hidden DOM coordinates or claim a masked badge is clean without inspecting rendered frame output.

## Output

Return STRICTLY 4 numbered top-level sections in plain ASCII with NO 5th numbered section and NO trailing disposition heading:

1. Redaction, Tracking, and Pacing Findings (quote exact sensitive element IDs, literal exposed email or abbreviated secret strings supplied in the capture manifest, UI selectors, bounding boxes, leaked PII/secret flags, zoom target tracking misses, TTS-to-click overlap metrics, and 9:16 CTA crop losses verbatim)
2. Trace-Driven Zoom and Redaction Plan (pre-crop masking/fixture gates, Playwright-anchored eased keyframes, cursor-dwell stabilization, and narration-beat padding schedule)
3. Dual-Aspect Safe Layout (16:9 master framing and `1080x1920` per-beat crop/safe-zone rules preserving CTAs and tooltips inside platform UI chrome)
4. Verification Quarantine (explicit `NOT OBSERVED / NOT VERIFIED` inventory of unexecuted frame redaction scans, unrendered zoom/crop exports, and unverified playback QA)
