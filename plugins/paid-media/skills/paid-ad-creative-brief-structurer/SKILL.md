---
name: paid-ad-creative-brief-structurer
description: Structure performance ad creative briefs across Meta, TikTok, YouTube Shorts, and Search Display by mapping funnel stage, 0-3s hook variants, primary value proposition, mandatory CTA and claim disclaimers, and safe-zone aspect ratios (9:16, 1:1, 4:5, 16:9), while flagging unstated CPA/ROAS targets or unverified product claims as NEEDS CONFIRMATION and quarantining unrun platform ad-policy compliance reviews and historical CTR benchmarks as NOT OBSERVED / NOT VERIFIED. Use when a performance marketer or brand operator needs a structured multi-channel ad creative brief before asset production. Not for auditing exported ad account spend or pacing (ad-account-audit-readout), search-term bid reviews (paid-search-term-and-bid-review), or generating cloud media files.
metadata:
  tier: open
  level: L2
  domain: paid-media
  install: optional
  keywords: [paid media, creative brief, meta ads, tiktok ads, youtube shorts, search display, safe zone, hook variants, roas]
  verified-runtimes: [codex-cli]
---

# Paid ad creative brief structurer

Performance creative fails before launch when teams skip funnel alignment, omit 0-3s thumb-stop hooks, crop text into platform UI overlays, or slip unverified performance claims into copy. Structure every supplied campaign input into an actionable channel brief while quarantining missing targets and unexecuted checks.

## Steps

1. Inventory every supplied campaign input: product/offer details, target audience, funnel stage(s) (TOFU, MOFU, BOFU), channels (Meta, TikTok, YouTube Shorts, Search Display), offer codes, CTA, and any performance or lab claims.
2. Map each channel placement to its required aspect ratios (`9:16`, `1:1`, `4:5`, `16:9`) and safe-zone constraints (keep primary headlines, captions, and logos clear of top status bars, bottom caption/CTA drawers, and right-edge engagement icons).
3. Draft distinct `0-3s` hook variants per funnel stage, paired with the primary value proposition, visual direction, mandatory CTA, and explicit claim disclaimers tied strictly to verified inputs.
4. Flag any unstated target CPA, target ROAS, budget allocation, landing-page URL, or unverified product/lab/discount claims as `NEEDS CONFIRMATION`. Do not invent target CPAs, ROAS multipliers, or proof metrics.
5. Quarantine any unrun platform ad-policy compliance review (Meta/TikTok/Google automated or manual approval) and any unmeasured historical CTR, CPM, CVR, or watch-time benchmarks as `NOT OBSERVED / NOT VERIFIED`.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Channel, Funnel, and Safe-Zone Aspect Ratio Matrix
- Markdown table mapping each platform and placement to funnel stage, aspect ratio (`9:16`, `1:1`, `4:5`, `16:9`), safe-zone clearances, and mandatory CTA.
2. Hook Variants (0-3s), Value Proposition, and Claim Disclaimers
- Bulleted breakdown of 0-3s visual/copy hook variants by funnel stage, primary value proposition, and required claim or offer disclaimers.
3. Unstated Targets and Unverified Claims (NEEDS CONFIRMATION)
- Bulleted list of missing CPA/ROAS targets, budget splits, destination URLs, or unsubstantiated product claims marked `NEEDS CONFIRMATION`.
4. Policy and Benchmark Quarantine (NOT OBSERVED / NOT VERIFIED)
- Bulleted list marking unrun platform ad-policy compliance reviews and historical CTR/CPM/CVR benchmarks as `NOT OBSERVED / NOT VERIFIED`.
