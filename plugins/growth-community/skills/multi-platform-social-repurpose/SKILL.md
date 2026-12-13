---
name: multi-platform-social-repurpose
description: Adapt a single long-form source (article, launch note, video script, or memo) into native posts for X, Threads, Instagram, LinkedIn, Facebook, TikTok, and YouTube Shorts using 2026 character budgets, pre-fold hooks, and strict hashtag caps without inventing claims. Use when repurposing content across multiple social channels. Not for planning an entire monthly content calendar from hours available (social-content-calendar) or brainstorming unrelated topics.
metadata:
  tier: open
  level: L2
  domain: growth-community
  install: optional
  keywords: [social repurpose, multi-platform social, X weighted limit, Threads topic tag, Instagram 5-hashtag cap, LinkedIn fold]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Multi-platform social repurpose

Turn one source draft into channel-native social copy calibrated to each platform's 2026 technical limits, visible preview fold, tag ceiling, and engagement culture.

Korean 2026 specification tables and tone samples are in `references/platform-specs-2026.ko.md`.

## Source grounding rule

- Extract core takeaways, concrete numbers, dates, and URLs ONLY from the supplied draft or prompt.
- Never invent promotional discounts, customer testimonial counts, launch dates, or external links; mark any needed missing link as `[URL placeholder]`.
- Keep one clear value proposition and one explicit call to action per platform variant.

## 2026 platform constraints and fold rules

Follow these verified limits unless the user supplies a Paid/Premium override (e.g., X Premium long-form):

| Platform | Max Length & Counting Rule | Visible Fold (Hook Zone) | Tag / Hashtag Rule (2026) | Format & Rhythm |
| --- | --- | --- | --- | --- |
| **X (free tier)** | **280 weighted chars** (Korean/CJK and emoji count as **2**, ASCII **1**, every URL wraps via `t.co` as **23**) | Entire post must punch upfront | **1-2** inline/end hashtags max (counted in weighted budget) | Split into a compact numbered thread only if one 280-unit post drops key proof |
| **Threads** | **500 chars** per post/reply (note: text attachment supports 10,000 chars for deep essays) | First **1-2 lines** carry tension/question | Strictly **1 topic tag** (no multi-hashtag blocks) | Conversational, crisp line breaks, zero corporate stiffness |
| **Instagram** | **2,200 chars** caption | **First ~125 chars** before truncation (`more`) | **Max 5 hashtags** per post or Reel (strict 2026 cap; never 10-30 tags) | Hook in line 1, whitespace every 2-3 lines, visual/carousel framing note |
| **LinkedIn** | **3,000 chars** post | **First ~140-210 chars** before `"see more"` | **3-5** domain-specific hashtags | Lead with outcome/insight, scannable short paragraphs, discussion prompt CTA |
| **Facebook** | Keep primary message scannable within ~150-300 chars (expandable) | First ~125-150 chars | **1-3** hashtags max | Community question or relatable story framing + link context |
| **TikTok** | **2,200 chars** video caption (Photo Mode: **90-char title** + 4,000 desc) | **First ~80-100 chars** on-screen | Safe max **5 hashtags** | Pair spoken/on-screen video hook + short searchable caption |
| **YouTube Shorts** | **100-char title** (front-loaded keywords) + **5,000-char description** | First ~40-50 chars of title | Up to **3** hashtags adjacent to title (<= 60 in desc) | Keyword-first title + 1-line value summary + chapter/resource CTA |

## Execution workflow

1. **Distill the source**: list 3-5 verified facts/angles present in the input and identify any missing destination link.
2. **Adapt per requested channel (not copy-paste)**: rewrite the opening hook inside each platform's visible fold window and match channel voice (conversational for Threads/X, visual/scannable for Instagram, insight-led for LinkedIn).
3. **Run self-audit budget check** before finalizing each variant:
   - X: compute weighted character total explicitly (`CJK*2 + ASCII*1 + links*23`) and verify `<= 280` (or thread each segment `<= 280`).
   - Threads: verify `<= 500` chars and strictly `1` topic tag (never multiple `#tag1 #tag2 #tag3`).
   - Instagram / TikTok: verify hook fits inside fold (~125 / ~80-100 chars) and hashtags `<= 5`.
   - LinkedIn: verify hook fits inside ~140-210 chars and `3-5` hashtags.
4. **Add compliance/disclosure reminder** when source indicates paid partnership, affiliate link, or AI-generated visual assets (e.g., AI Basic Act / KFTC sponsorship disclosure).

## Output per platform

- **Hook preview + Full copy**
- **Budget check line**: `Weighted/Char count vs limit | Fold check (~N chars) | Tag count (within cap)`
- **Visual / attachment cue**: concise 1-line asset suggestion (or mark `[attach source visual]`).
