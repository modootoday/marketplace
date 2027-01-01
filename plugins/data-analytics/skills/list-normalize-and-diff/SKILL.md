---
name: list-normalize-and-diff
description: Compare two lists or clean identifier, name and address columns before a hand-off - state the normalization first, report differences in both directions with counts that reconcile, list every merged or dropped key, and keep postal codes and leading zeros. Use when asked what is in one list but not the other, to combine address columns, or to clean registration, asset or test identifiers before an upload. Not for fuzzy record linkage at scale or database deduplication in SQL.
metadata:
  tier: open
  level: L3
  domain: data-analytics
  install: optional
  keywords: [list comparison, set difference, normalization, deduplication, identifiers, address columns]
  verified-runtimes: [claude-code, codex-cli]
---

# Normalize, then diff

Hidden spaces, case, symbols and formatting differences make two lists look unequal.
Cleaning them silently makes keys disappear. Do the cleaning in the open.

## Steps

1. State the normalization rules before comparing, as a short numbered list: trim, case,
   hidden characters (non-breaking space, zero-width), full-width to half-width,
   punctuation and separators. Apply only the rules you listed.
2. Normalize into a new column and keep the original value beside it. Never overwrite.
3. Diff on the normalized key: A not in B, B not in A, and in both. Report duplicates
   within each list with counts.
4. Reconcile the counts explicitly for BOTH lists with the exact arithmetic equation:
   `rows in A = only_in_A + in_both + duplicate_extras_in_A`
   `rows in B = only_in_B + in_both + duplicate_extras_in_B`
   Count carefully on distinct normalized keys (not raw rows). If the arithmetic does not
   close, stop and find the gap before reporting.
5. List every individual row across BOTH lists that was changed, normalized or merged into
   a duplicate, in a row-by-row table (`list | row | original | normalized | rule/action`),
   explicitly showing trailing or hidden whitespace (such as non-breaking spaces),
   case-folding, separator/hyphen removal and duplicate rows. A summary count alone is
   never enough.
6. Preserve postal codes, phone numbers and identifiers with leading zeros as text in
   every output and combined column (verify values starting with `0` still start with `0`,
   never converted to numbers). When combining address or name columns, say how a missing
   part is handled and check no postal code was lost.

## Data errors versus rule questions

Separate what is clearly the same record (trailing space, case, specified separator) from
what needs an owner's decision. Always cross-check `A-only` rows against `B-only` rows
for possible same-entity pairs that share other fields (for example same postal code,
phone, email, or reordered names such as `"Last, First"` vs `"First Last"`). Flag those
pairs for a human to decide; never auto-merge, rename or delete either row.

## Output

1. Numbered normalization rules (stated BEFORE any difference list).
2. Count and reconciliation table for List A and List B (distinct keys + exact equation).
3. Difference lists (`A only`, `B only`, `in both`, duplicates in A and in B).
4. Row-by-row changed/merged table covering BOTH lists.
5. Combined text column with leading zeros preserved as text.
6. Open questions for the data owner (possible same-entity pairs and rule ambiguities).
