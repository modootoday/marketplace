---
name: research-coverage-chronology-audit
description: Audit a research answer on a field, policy, history or genre for missing key items and wrong dates - fix scope and period, build the item list from at least two independent sources, date and source every entry in order, separate proposed from enacted and claims from findings, and report coverage gaps and searches not run. Use when a survey, timeline or background report looks incomplete or mixes proposals with enacted rules. Not for checking that individual citations exist; use research-source-verification for that.
metadata:
  tier: open
  level: L3
  domain: academic-research
  install: optional
  keywords: [literature survey, chronology, coverage gaps, policy timeline, claim source table]
  verified-runtimes: [claude-code, codex-cli]
---

# Coverage and chronology audit

Users who asked an assistant for a decade of research in a field, a policy history or a genre
overview report the same defects: major items missing, dates wrong, proposals described as
rules, and real and fictional or same-name people mixed.

## Steps

1. Fix the scope and period in one line before writing. Ask if either is missing.
2. Build the list of items from at least two independent sources (for example a review
   article and a primary record) before writing prose. An item that appears in one source
   only is marked as such.
3. Give every item a date and a source, then sort by date. Mark the earliest known source,
   and say when an earlier one might exist.
4. Separate the categories that get blurred: proposed versus enacted versus in effect
   (each keeps its own separate dated entry or field), claim versus finding, commentary or
   opinion articles versus policy or enacted rules, real versus fictional, and people or
   works that share a name.
5. Check the period for holes: empty early or middle sub-periods inside the requested window,
   an item known to be central that is absent, outcomes after the last item (exemptions,
   amendments, reversals, or suspensions), and whether each single-source item still lacks a
   second independent source.
6. Report the coverage gaps and the searches or sources not tried, so the reader knows
   what the list does not show.

## Output

Provide three explicit sections in every audit:
1. A claim-source table (date in chronological order, item, status/category, source or
   `"source needed"`). When no search was possible, state in one sentence that nothing in the
   list has been verified against a source, and do not invent sources or dates.
2. **Coverage gaps**: list empty sub-periods in the stated window, post-final-item outcomes
   (exemptions, later changes, reversals, or suspensions), and the missing second independent
   source for each single-source entry.
3. **Searches and sources not tried**: list the registries, databases, or primary records not
   checked. Do not fill a gap from memory; write it as `"to search"`.
