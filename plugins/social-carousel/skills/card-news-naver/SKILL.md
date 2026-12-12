---
name: card-news-naver
description: Make Korean card news for Naver blog posts and Naver channels - square or portrait cards with large Korean headlines that wrap at word boundaries, one message per card, readable at phone size, the post text around the cards for search, and alt text. Use when the user wants Korean card news (a series of text-led square images) for a Naver blog or a Korean social channel. Not for English carousels or video thumbnails.
metadata:
  tier: open
  level: L3
  domain: content-writing
  install: optional
  keywords: [card news, Naver blog images, Korean typography, carousel images, alt text]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Card news for Naver

Card news is read on a phone, card by card, inside a blog post that also has to
be found in search. So the cards carry the message and the post text carries the
search.

## Cards

- **Narrative arc (5-8 slides, strictly one message per card)**: open with `HOOK`
  (the promise of the series), step through `INFO`, `VISUAL`, or `STORY` slides, and end
  with a `CTA` card that ALSO holds strictly one single message (either one crisp takeaway
  OR one single next action — never pack multiple summary tips or recaps into the CTA
  headline or subtitle).
- **Headline budget**: one short headline of a few words (under ~20 Korean chars) and
  at most two short lines; keep any optional subtitle concise inside safe margins.
- **Korean typography**: break lines at word boundaries (never mid-word), keep
  particles with their nouns, avoid a single word alone on the last line.
- **Visual consistency**: square (`1080x1080`) or portrait (`1080x1350`), identical
  across every slide; lock one palette, typography hierarchy, safe edge margin, and
  recurring brand/slide-number anchor.
- **Phone readability & licensing**: check contrast and size at phone width, and use a
  font licensed for distribution.
- **Generator-agnostic image prompts (when requested)**: output a structured spec per
  slide (`slide_number`, `role`, exact Korean text overlay, reserved text area, visual
  scene, lighting/palette tokens, `aspect_ratio`, negative list) without locking to
  one image generator.

## The post around the cards

- **Explain why in your output**: state explicitly in the user's plan that Naver search
  reads and indexes the blog post body text and image alt text rather than text
  embedded inside card images.
- **Complete companion text**: write the post's title and opening for the search intent
  (see `naver-blog-seo` when installed), repeat **100% of every card's headline and
  subtitle message** as scannable companion text beneath each card (never omit any tip
  or recap from a card), and add descriptive alt text for every image.

## Check

Look at every card at phone size, check the line breaks, verify visual consistency
across slides, and read the post without the images: it should still make sense.
Korean line-break, slide-role, and companion-text examples are in
`references/linebreaks.ko.md`.
