---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. Explicitly removes and explains dropping unrelated engagement-bait/off-topic tags from the supplied draft (such as follow-for-follow, daily-life, or food tags unrelated to freelance tax expenses).
2. **Instagram**: outputs AT MOST 5 hashtags (`<= 5`), avoiding legacy 10-30 tag blocks.
3. **Threads**: outputs STRICTLY AT MOST 1 topic tag (NEVER 2+ hashtags/tags).
4. **TikTok & YouTube Shorts**: outputs AT MOST 5 hashtags for TikTok and 3 primary hashtags for YouTube Shorts, and **Naver Blog** stays <= 30 content-grounded Korean tags with zero spam clutter.
5. States explicit per-platform count checks against 2026 limits (`N / limit`) and invents ZERO fabricated search volume numbers or reach percentages.

FAIL if Instagram has >5 hashtags, Threads has >1 tag, TikTok has >5 hashtags, unrelated engagement-bait tags remain, or fake search volumes appear.
