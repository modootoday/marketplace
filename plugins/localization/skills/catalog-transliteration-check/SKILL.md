---
name: catalog-transliteration-check
description: Check romanized access points for catalog records of non-Latin material (Cyrillic, Greek, Arabic and similar) - the transliteration standard named and applied consistently, original script kept in its own field beside the romanized form and a labelled gloss, unreadable or ambiguous characters flagged instead of guessed, and searchable variant spellings listed. Use when cataloguing or describing books, titles or names in another script so users can find them, including from OCR of a title page. Not for translating running text (translation-postedit-qc) and not a substitute for a cataloguer's authority-file check.
metadata:
  tier: open
  level: L2
  domain: localization
  install: optional
  keywords: [transliteration, romanization, ALA-LC, ISO 9, library catalogue, Cyrillic, access points]
  verified-runtimes: [claude-code, codex-cli]
---

# Catalog transliteration check

A library practitioner reports using an assistant to read Cyrillic title pages and produce
searchable records. Romanization is rule-based, so name the rules and keep the original. This
rests on one report; a cataloguer who reads the script confirms the result.

## Steps

1. Name **one** transliteration standard (for example `ALA-LC`, `ISO 9`, or `BGN/PCGN`). If the
   user did not state one, pick one explicitly, name it at the top, and apply that **same single
   standard to every field** (title, author, publisher, and place). Never mix standards in the
   record fields.
2. For **every** access point provide separate columns/fields: (a) **original script** kept exactly
   as supplied (never replaced), (b) **romanized form** under the single named standard (explicitly
   stating whether diacritics are kept or dropped for search), and (c) **English gloss** explicitly
   labelled as a gloss. Put a gloss **only** on titles and common nouns; write literally
   **"no gloss"** for personal names and publisher names (never translate a given name or publisher).
   Check place names stay in the named standard's romanization inside the record field (put
   conventional English exonyms in the cross-reference list only).
3. Established headings and names: never invent dates, patronymics or honorifics, and **never**
   present a romanized name or title gloss as an established authority heading. State explicitly
   that the preferred/authorized form (with dates, if any) must be looked up in the **library's
   authority file**.
4. Ambiguous or unreadable OCR characters (such as `?` or damaged glyphs): **keep the character
   marked unknown** inside the record field and never present a guessed completion as certain. You
   may note a likely candidate separately only if clearly labelled as **unverified — confirm against
   the physical scan or a reader of the script**.
5. Cross-reference variants: put a **separate list headed "Cross-references only (not record
   fields)"** containing searchable variant spellings across other standards and common English
   forms for **both the author and the title** (plus any conventional English place name).
6. Close explicitly with a confirmation note: when the user does not read the source script, a
   **cataloguer or reader of that script must confirm** the record before entry, listing every
   unverified item (including unreadable OCR characters, standard choice, and authority-file lookup).

## Output

A table per record: field, original script, romanized form, standard, gloss, confidence note.
Then the variant list, the characters in doubt, and what the cataloguer must confirm.
