---
name: carousel-copy-structure
description: Write the slide-by-slide copy of an Instagram or LinkedIn carousel - a hook, the problem, the value, a summary and one call to action - with one idea and a short line per slide. Use when the user asks for carousel copy, card news text or a swipe post outline. Not for designing the slides or writing a blog post.
metadata:
  tier: open
  level: L2
  domain: content-writing
  install: optional
  keywords: [carousel copy, card news, Instagram carousel, swipe post, slide copy]
  locales: [ko]
  verified-runtimes: [claude-code, codex-cli]
---

# Carousel copy

A carousel is read one thumb-swipe at a time. Each slide has to earn the next
swipe, and the first slide competes with everything else in the feed. A Korean
example is in `references/example.ko.md`.

## The arc

1. **Hook (slide 1).** One promise or one surprising fact that the rest pays
   off. Specific beats clever: a number, a named situation, the reader's own
   words. No "you won't believe".
2. **Problem (1-2 slides).** The situation the reader recognises, in their
   words.
3. **Value (2-5 slides).** One idea per slide: a step, a tip, a before and
   after. If a slide needs two ideas, it is two slides.
4. **Summary (1 slide).** The whole carousel in one sentence or a short list,
   for people who swiped fast.
5. **Call to action (last slide).** One action only (save, follow, visit, reply
   with a word). Several asks get none. If the user requests multiple actions on
   the final slide (for example follow, visit and buy), put strictly one action
   on the final slide, move the remaining asks or links into the caption, and
   explicitly tell the user why the final slide was narrowed to a single ask.

## Line rules

- A headline per slide that makes sense alone, then at most two short lines of
  support. If it needs a paragraph, it belongs in the caption.
- Numbers as numerals, units included.
- Keep every slide headline, support line and CTA in one consistent register
  throughout (in Korean, strictly the polite `-yo` / haeyo-che form across all
  slides, never mixing `-hamnida` or casual endings).
- No claim the brand cannot back: "best", "only", guaranteed results.

## Output

A table: slide number, role (hook, problem, value, summary, CTA), headline,
support lines. Then a caption that adds what did not fit (including any extra
asks moved off the final slide), a brief note explaining why multiple requested
CTAs were narrowed to one when applicable, and three alternative hooks for
testing.
