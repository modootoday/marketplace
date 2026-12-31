---
name: brand-token-kit
description: Turn a brand's colours, type, logo rules and forbidden patterns into one tokens.json that every asset reads, with contrast checked and every value traced to a source. Use when the user wants to fix a brand's design rules in one file, set up design tokens for assets or slides, or keeps getting off-brand outputs, or has a list of HEX values to give role-based names with a collision and contrast check. Not for building a full UI component library.
metadata:
  tier: open
  level: L2
  domain: brand-design
  install: optional
  keywords: [design tokens, tokens.json, brand guidelines, colour palette, typography]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Brand tokens

Off-brand assets usually come from a value retyped from memory: a blue that is
almost the brand blue, a font that is almost the brand font. One file that every
template reads removes the retyping.

## Gather before you write

Collect the sources: a brand guide, the logo files, the live website's CSS,
existing approved assets. Every token you write names the source it came from.
A value you had to guess is marked as a guess and listed at the end; do not
round a guess into a fact.

## The file

Write `tokens.json` with these groups, using names that say the role, not the
look (`color.text.primary`, not `color.darkBlue`), and emit W3C Design Tokens fields
(`$value` / `$type`) when cross-platform tooling expects them (Korean token review notes
are in `references/brand-tokens-checklist.ko.md`):

- **color**: brand, text, background, surface, border, and state colours
  (success, warning, danger), each as hex, with the light and dark variant when
  the brand has both.
- **type**: heading and body families with fallbacks, sizes as a scale, weights,
  line heights. Record the licence of each font and where it may be used.
- **space and radius**: a short scale, not every value ever used.
- **logo**: files per background, minimum size, clear space, and what is
  forbidden (stretching, recolouring, placing on busy photos).
- **forbidden**: words, colours, image subjects or layouts the brand never uses.

## Check it

- Text and background pairs meant to be read together meet WCAG contrast (4.5:1
  for body text, 3:1 for large text). Report each pair with its ratio; a pair
  that fails is fixed or marked as not for text.
- Every font licence permits the uses listed (web, video, print).
- No two tokens hold the same value under different roles unless that is
  intended; say which.

## Naming colours from a list of HEX values

When the request is only to name some HEX values (no full token file), do this and stop:

1. Keep every HEX **verbatim** as given, including digits that look like typos. Never round, snap
   to a nearby colour, or merge two values; report near-duplicates without altering them.
2. Name **every** token by **role plus a stable scale/variant step** (e.g., `color.brand.primary` /
   `color.brand.500`, `color.accent.400`, `color.surface.base`, `color.text.link`) so adding shades
   later never forces renaming — never by visual look (no `navy`, `sunshine`, `yellow`). Roles come
   strictly from what the user stated; mark any unstated role explicitly as a **guess/placeholder**.
   Before writing the table read `references/naming-example.md`: carry a **Basis** column marking
   every role word the user did not supply as a guess.
3. Collision check (required): flag **any pair differing by 1 to 3 per RGB channel** as a
   near-duplicate (note their contrast ratio is about `1.0:1`), never merge or round them silently,
   and ask the owner which HEX is intended (or keep both labelled legacy/probable typo for owner
   decision). Also confirm no two token names collide after lower-casing.
4. Contrast pairs (required): compute and report the exact WCAG contrast ratio **to two decimal
   places** (explicitly labelled computed) for **every** foreground/background pair the user
   mentioned, mark **pass or fail** against `4.5:1` (body text) and `3:1` (large/UI text), and for
   every failing pair propose a concrete fix (e.g., a different ink or surface from the supplied
   palette) **without changing the supplied HEX value itself**.
5. Always describe how the tokens extend as a scale (e.g., `100` to `900` steps or role + variant)
   so future additions do not rename existing tokens.

Say that colour names are a naming proposal from one source of requests, and that the brand
owner decides.

End with the open questions the brand owner must answer.

## Official assets and co-brand use

If canonical files, source or permitted-use evidence are missing, provide a provisional inventory and request those missing files, sources and terms without implying approval.
Keep canonical asset source, retrieval date, version/hash, background variant and permitted-use evidence beside each logo/font entry. Separate supplied official rules from provisional layout choices. For co-brand lockups, respect each mark's minimum size and clear space; equal bounding-box widths do not establish optical balance. Record separator, spacing, background and placement variants for rendered review without stretching or recoloring original files. Do not infer usage rights from a downloadable asset or repost.
