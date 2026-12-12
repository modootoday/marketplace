---
name: naver-trend-analysis
description: Read Naver search and shopping trend data correctly - Data Lab ratios are relative to the peak inside one request, not search volumes; absolute monthly volumes come from the search ad keyword tool; compare keywords only within one request and say which filters were used. Use when analysing Korean search interest, comparing keywords on Naver, or turning Naver Data Lab or keyword-tool numbers into a recommendation. Not for Google Trends or web analytics.
metadata:
  tier: open
  level: L2
  domain: data-analytics
  install: optional
  keywords: [Naver Data Lab, search trend, keyword volume, Korean search, shopping insight]
  locales: [ko]
  verified-runtimes: [codex-cli, grok-cli]
---

# Naver trend data

The most common mistake is reading a Data Lab ratio as a count. The second is
comparing ratios from two separate requests. Both produce confident and wrong
recommendations.

## What each source measures

| Source | Number | Meaning |
| --- | --- | --- |
| Data Lab search trend | ratio 0-100 per period | relative to the highest point among the keyword groups in that one request |
| Data Lab shopping insight | ratio 0-100 per period | click share relative to the peak in that request, by category or keyword |
| Search ad keyword tool | monthly searches (PC, mobile) | absolute estimate for the last month; small volumes are shown as a floor value |

So: 100 is "the busiest period of the busiest group in this request", not 100
searches. Adding a keyword to the request can change every other keyword's
numbers.

## Compare correctly

- Put keywords you want to compare in the same request (as separate groups), with
  the same period, time unit (`date`, `week`, or `month`), device, gender, and age
  filters, and record every parameter in your report. When asked to compare across
  separate requests or different filters, explicitly state both that: (1) separate
  requests or mismatched filters cannot be compared directly and must be rerun in
  one request with identical filters, and (2) the ratios are relative indexes inside
  each request, not search counts (not search volumes).
- To anchor ratios to volume, pair one keyword's ratio series with its absolute
  volume from the keyword tool for the same month, and scale; say that the result
  is an estimate.
- Group synonyms and spellings into one keyword group when the question is about
  the topic, not the spelling.

## Read the shape and triangulate

- **Seasonality vs. spike vs. inflection**: check prior-year overlapping windows for
  recurring seasonality, check news or broadcast dates before generalizing a one-off
  spike, and verify sustained multi-period direction changes across at least two
  time units before calling an inflection.
- **Cross-source triangulation**: pair search trend ratios with Data Lab shopping
  insight click ratios or search-ad keyword volumes (and demographic/device slices
  when provided) before recommending content or commercial bets.
- **Bounds and uncertainty**: flag small-volume floor values, missing segments, and
  ratio-to-volume scaling error bounds; never present scaled numbers or relative
  ratios as exact search counts.

## Report

1. Request parameters (keyword groups, period, time unit, device, gender, age).
2. Observed numbers: explicitly state in every reply that Data Lab ratios (`0-100`)
   are relative indexes to the peak inside that one request and **not search counts
   (not search volumes)**, distinct from keyword-tool monthly searches.
3. Trend shape classification (seasonal, spike, or sustained shift) and cross-source context.
4. Actionable recommendation together with data limits and uncertainty. Korean query
   examples and a check-in skeleton are in `references/query-examples.ko.md`.
