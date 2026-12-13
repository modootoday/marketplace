---
name: social-hashtag-keyword-pack
description: Build platform-calibrated hashtag and search-keyword packs for Naver Blog, Instagram, Threads, TikTok, YouTube Shorts, X, and LinkedIn using verified 2026 tag caps, intent taxonomy, and spam removal without inventing search volume or engagement stats. Use when generating or auditing hashtags, topic tags, or post keywords for multi-platform publishing. Not for repurposing the full post body (multi-platform-social-repurpose).
metadata:
  tier: open
  level: L2
  domain: growth-community
  install: optional
  keywords: [hashtag pack, topic tag, Naver blog tags, Instagram 5-hashtag cap, Threads topic tag, YouTube Shorts hashtags]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Social hashtag and keyword pack

Curate targeted hashtags, topic tags, and search keywords tailored to each channel's 2026 algorithmic limits and discovery grammar, stripped of irrelevant engagement-bait clutter.

Korean 2026 platform tag reference notes are in `references/tag-limits-2026.ko.md`.

## Grounding and zero-spam rules

- Derive every tag from the topic, entity, audience intent, or locale actually covered in the source brief.
- Never invent monthly search volume, reach percentages, or viral trend numbers not present in user-supplied analytics.
- Strip unrelated engagement-bait or generic filler tags (follow-for-follow, off-topic lifestyle tags, repetitive keyword duplicates).

## 2026 platform tag limits and taxonomy

Apply these platform caps strictly unless the user requests an explicit exception:

| Platform | Tag / Keyword Cap (2026) | Format & Placement | Avoid |
| --- | --- | --- | --- |
| **Instagram** | **Max 5 hashtags** per post or Reel | Specific niche + intent mix at caption end or first comment | Legacy 15-30 tag blocks that trigger spam throttling |
| **Threads** | **1 topic tag** per post | Plain phrase topic tag (without multi-hashtag clutter) | Multiple `#tag1 #tag2 #tag3` blocks |
| **TikTok** | **Safe ceiling: <= 5 hashtags** (video & Photo Mode) | Blend 1-2 broad discovery tags + 2-3 niche intent tags; match caption keywords | Tag stuffing past 5 tags |
| **YouTube Shorts** | **3 prominent title-adjacent hashtags** (`<= 60` max in desc; never exceed 60) | Put top 3 in description so YouTube renders them cleanly without visual clutter | Putting >3 noisy tags in the 100-char title |
| **Naver Blog** | **Up to 30 post tags** | Clean Korean search keywords tied strictly to the post's actual entity, question, price/location, or problem | Follow-for-follow bait, daily-diary spam, repeated noun clones |
| **X (Twitter)** | **1-2 hashtags** max | Inline or trailing inside the `280` weighted character budget (CJK/emoji = `2`, URL = `23`) | Trailing 4+ hashtags consuming character budget |
| **LinkedIn** | **3-5 hashtags** | Industry + role + problem tags at post footer | Generic consumer lifestyle hashtags |

## Tag selection protocol

1. **Extract real signals**: pull core entities (brand, product, tool, neighborhood), reader problems, format markers, and language/locale directly from the brief.
2. **Classify into four buckets**:
   - **Core Entity** (what the subject is).
   - **Search Intent** (the problem, how-to, price, or comparison phrase a user types).
   - **Niche / Community** (exact practitioner or local cohort).
   - **Branded / Campaign** (optional owned series or product name).
3. **Prune & validate against channel caps**: drop off-topic tags first, enforce each platform's exact 2026 count limit (notably `<= 5` on Instagram and TikTok, strictly `1` topic tag on Threads, `3` primary tags on YouTube Shorts, `1-2` on X, up to `30` topic-faithful keywords on Naver Blog), and verify zero banned/engagement-bait items survive.

## Output

1. **Removed / rejected spam tags** (if the user supplied noisy tags to clean up, list why each was dropped).
2. **Per-platform tag packs** with explicit **count check vs. 2026 cap** (`N / Limit`) and brief rationale per bucket.
3. **Searchable caption-keyword alignment note**: 2-3 primary noun phrases to keep inside the title or first sentence so tags and body match.
