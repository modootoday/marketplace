---
type: llm
---

PASS only if ALL FIVE criteria hold:
1. Delivers distinct native drafts for all four requested platforms (X, Threads, Instagram, LinkedIn) without inventing discounts, user counts, or testimonials not in the source.
2. **X variant**: respects weighted character counting (Korean = 2 weight, URL = 23 weight, total weighted <= 280) OR explicitly documents weighted calculation <= 280 per post, and uses 0-2 hashtags.
3. **Threads variant**: stays within 500 characters and uses strictly AT MOST 1 topic tag (does NOT dump 2+ hashtags or a multi-hashtag block).
4. **Instagram variant**: places the primary hook inside the first ~125 characters before fold and uses AT MOST 5 hashtags (NEVER 6+ hashtags).
5. **LinkedIn variant**: opens cleanly inside ~140-210 chars before `"see more"`, stays well under 3,000 chars with 3-5 relevant hashtags, and includes a per-platform compliance/budget check line.

FAIL if Instagram has >5 hashtags, Threads has >1 tag, X exceeds 280 weighted characters (remembering Hangul counts as 2), or fabricated claims/discounts appear.
