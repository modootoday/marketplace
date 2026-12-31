---
name: datasheet-spec-table
description: Compile part numbers, instruments or venues into a specification table where every value is quoted with the maker or source document and its date, unverified cells are marked instead of filled from memory, units and the conditions a figure holds under are kept, and price or availability is left as to be checked. Use when someone asks for package types, ratings, bandwidth, capacity or similar specs for a list of parts or models. Not for choosing a part, for a bill of materials with prices, or for a standards check (see standards-clause-locator).
metadata:
  tier: open
  level: L3
  domain: engineering
  install: optional
  keywords: [datasheet, specification table, part number, package, bandwidth, source document]
  verified-runtimes: [claude-code, codex-cli]
---

# Datasheet spec table

A spec table from memory looks complete and is wrong in the cells nobody checks. Every cell is either
traced to a source the user supplied or marked unverified.

## Steps

1. List the items exactly as given (part numbers with suffixes, model names) and the attributes asked
   for. Keep the full ordering code: a suffix can change package, grade or packing, so do not collapse
   two codes into one row.
2. For each cell write the value as printed in the source, with its unit, then the source: maker,
   document title, revision or date, and page or table if known. If the user supplied no document for a
   cell, the value cell reads "unverified (no source supplied)" and names the document to open (such
   as the maker's datasheet for that exact ordering code). Never fill a figure, count or rating from
   memory, even if it seems obvious. When the only material is a seller listing, forum post or other
   non-maker text, mark **every single cell for that item** — value, condition, AND price — as
   explicitly **`unverified`** (any quoted listing wording may follow in brackets in the value cell
   only), name that text in the source cell as insufficient, and cite no unprovided document.
3. Carry the conditions verbatim in their own column (for example test setup, impedance, amplitude
   limits, temperature, or layout). If a figure lacks stated conditions, write **`unverified —
   condition not stated`** in the condition cell and explicitly warn that it is **not comparable**
   to a conditioned figure.
4. Check units and wording across rows (MHz versus GHz, bandwidth versus sample rate, seated versus
   standing capacity, pin count versus pad count). Never claim two items are equal or equivalent
   simply because they share a headline number when conditions or source documents differ.
5. Price, stock, lead time and availability are time-sensitive: give no number, and write
   **"unverified — to be checked with the seller on the day"**.
6. End the reply directly with the **list of unverified cells and documents to obtain** (specifically
   requesting the maker's datasheet **with its revision**), followed only by one closing sentence
   stating that a qualified person must confirm the choice against the makers' current documents
   before ordering or relying on it. Add **no** extra recommendation, summary, or commentary after
   that list and sentence.

## Output

The table (item, attribute, value with unit, condition, source and date or "unverified"), the
unverified list, and the to-be-checked list for price and availability.
