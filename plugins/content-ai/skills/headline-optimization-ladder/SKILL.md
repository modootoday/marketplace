---
name: headline-optimization-ladder
description: Engineer tiered headlines and titles across a 4-rung optimization ladder (Search and AI Answer intent, Editorial utility, Community curiosity, and Social punch) with Naver mobile 23-27 char front-loading, body-proof gating, and strategic trade-off coaching without clickbait hallucination. Use when asked to generate, rank, or teach headline writing for Korean blogs, editorial platforms, newsletters, or social video. Not for editing an entire blog body or keyword-research audits (naver-blog-seo).
metadata:
  tier: open
  level: L2
  domain: content-writing
  install: optional
  keywords: [headline optimization, Korean blog titles, Naver mobile truncation, title ladder, AI Briefing titles, clickbait guard]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Headline optimization ladder

Generate and coach multi-tier titles across an intentional spectrum from deterministic Search & AI Answer clarity to high-contrast social hooks, anchored strictly to facts verified inside the body draft.

Korean ladder tables and platform limits are in `references/headline-ladder-2026.ko.md`.

## Operating modes

- **Generation mode** (user supplies a topic or draft): analyze core takeaway, audience pain, verified numbers/dates, and tonal register, then produce candidates structured across the 4-rung ladder plus top channel picks.
- **Coaching mode** (user asks how to write titles or why a draft underperforms): teach the 4-rung progression, show before/after rewrites of the user's draft, and explain exact truncation and credibility trade-offs.

## Four-rung (20-style) title optimization ladder

Build candidates across four distinct tiers (selecting the strongest representative styles per rung, or all requested styles up to 20):

1. **Rung 1 — Search & AI Answer Intent (Steps 1-5)**:
   - Exact keyword front-loaded, zero symbol noise, literal promised deliverable (`method`, `guide`, `cost comparison`, `how/why` question).
   - Highest priority for Naver Search, SmartBlock, Google SEO, and AI Briefing citation alignment (pair cleanly with the body's opening 200-char answer).
2. **Rung 2 — Recommendation & Practical Utility (Steps 6-10)**:
   - Highlight immediate reader benefit, contrast (`before vs after`, `A vs B`), social proof ONLY when present in the draft, and time/cost clarity.
   - Fits Tistory, SaaS blogs, home-feed recommendations, and newsletters.
3. **Rung 3 — Community & Feed Curiosity (Steps 11-15)**:
   - Frame non-obvious insight gaps, common misconceptions, quiet warnings, or counter-intuitive takeaways **supported by the body text**.
   - Fits Brunch essays, Reddit/Blind/community shares, and Threads/LinkedIn leads.
4. **Rung 4 — Short-Form & High-Contrast Hook (Steps 16-20)**:
   - High punch, short cadence, direct first-person tension or pattern break for Reels/Shorts/X overlays.
   - **Strict bait guard**: never invent fake scandals, guaranteed financial promises, or claims absent from the draft just to reach Tier 4 intensity. If the body lacks proof for an extreme claim, state the gap explicitly instead of fabricating bait.

## 2026 platform length and front-loading rules

- **Naver Search Mobile safe zone**: aim for **23-27 Korean characters including spaces (safe ceiling: <= 25 chars for zero truncation)**; place the primary search phrase and tangible payoff **within the first 22 characters** so mobile ellipsis (`...`) never hides what the reader gets. Count characters including spaces accurately before printing the length badge, keep the top Naver Search pick inside the 23-27 char target, and explicitly mark any option over 27 chars as a mobile truncation risk.
- **Fact & qualifier fidelity**: preserve uncertainty and approximation qualifiers (`about`, `approx.`, and the source language's equivalent qualifiers), sample sizes, time windows, and exact prices verbatim whenever cited inside a title or diagnosis table.
- **Keyword & symbol discipline**: never repeat the same noun phrase twice, avoid decorative bracket spam (`[Tips][Must-Read]`), emojis, stars, or tilde (`~`) filler inside Search-tier titles.
- **Channel calibration**:
  - **Brunch / Editorial**: emotional or reflective phrasing without SEO keyword stacking.
  - **Tistory / Tech docs**: clean scannable noun phrasing aligned with post tags.
  - **YouTube / Shorts**: `<= 100` chars total with critical terms in the first `40-50` chars.

## Output

Every response MUST satisfy this **Mandatory 5-Point Verification Checklist** before finishing:

1. **Draft diagnosis & grounded-numbers lock**: extract ALL supplied factual figures, frequencies, prices, and time windows verbatim (never invent savings, percentages, or missing case outcomes; note missing proof explicitly).
2. **Explicit 4-Rung Ladder Structure**: label all 4 progression tiers clearly — **Rung 1 (Search & AI Answer Clarity)**, **Rung 2 (Practical Utility / Recommendation)**, **Rung 3 (Community Curiosity)**, and **Rung 4 (High-Impact Social / Feed Hook)**.
3. **Naver Search Mobile front-loading (`23-27` chars incl. spaces)**: verify that Rung 1 / Naver Search Mobile candidate(s) front-load the primary search phrase near the start AND measure cleanly within **23-27 Korean characters (including spaces)**, with **ZERO decorative brackets (`[...]`) or symbol prefixes**.
4. **Exact character count & truncation check on every candidate**: count every Korean character including spaces carefully and print `(N chars incl. spaces)` alongside every title option, explicitly flagging any candidate above `27` chars as a mobile truncation risk.
5. **Channel top picks with trade-off coaching**: deliver separate best picks for **Naver Search Mobile** vs. **Brunch / Editorial / Social Feed**, explaining the exact trade-off (search-query match vs. click curiosity and opening-paragraph fidelity).
