---
name: research-source-verification
description: Check AI-suggested papers, citations, measurement instruments and extracted statistics before they go into research notes or a manuscript - match each citation to a real index entry, pull instruments and scales only as quoted text, and screen papers against the research question. Use when an assistant recommends a paper, a scale or a reference list, or when you extract methods or measures from a paper. Not for formatting citations or writing the literature review itself.
metadata:
  tier: open
  level: L3
  domain: academic-research
  install: optional
  keywords: [citation check, hallucinated references, DOI verification, measurement instrument, literature screening]
  locales: [ko]
  verified-runtimes: [claude-code, codex-cli]
---

# Research source verification

Users report that assistants recommend papers that cannot be found anywhere and name
measurement instruments that do not exist. A reference is a claim until an index confirms it.

## Rules

1. Every citation an assistant produced, including your own earlier ones, is unverified until
   author, year, title, venue and DOI or URL all match one entry in a real index (Crossref, the
   publisher page, PubMed, Google Scholar or a library catalogue). For technical standards,
   policy, or market claims outside academic papers, verify against the primary official
   publisher, agency, or standards document rather than secondary blog summaries.
2. Without a search tool, say so plainly: you cannot confirm that a paper exists. Never
   complete a half-remembered citation, never invent a DOI, and **never endorse a supplied
   reference from memory** (never write that its author, year, title, or proceedings details
   "match a known paper" or look accurate) — mark it `unverifiable` and require manual
   index verification by the user.
3. A near match is not a match. A wrong year, an author spelled differently or a different title
   is a mismatch: report the differing field, do not fix it silently. When no search tool is
   available and a supplied reference shows an apparent conflict on a field (such as a known
   work listed with a conflicting publication year, author, or venue), explicitly mark it
   `mismatch` (suspected, still unverified without an index) and list both values rather than
   silently correcting it or hiding it under a bare `unverifiable`. Reserve `unverifiable` for
   unrecognized or fabricated entries (never describe content, invent a DOI, or suggest a
   replacement) and for entries needing index confirmation.
4. Instruments, scales, item counts, subscales and statistics are extracted only as text that
   appears in the supplied paper or abstract, with page or section. Anything not in the text is
   written as "not stated". Do not fill from memory, and separate a scale that is used in the
   study from one that is only mentioned in the references.
5. Before deep reading, screen each paper against the stated research question: include or
   exclude, with one reason tied to the text. Ask for the research question if none was given.

## Output

A table, one row per source: source as given, status, evidence, next step.

- `verified`: every field matched, with the index entry you matched it to. Never use this on memory alone when no search tool was available.
- `mismatch`: name the field that differs and both values (when no search tool was available, label it suspected and still requiring manual index confirmation).
- `unverifiable`: no index entry found, or no search was possible. Do not guess content, invent a DOI, or suggest a replacement.

Then a second table for extracted measures: item, quoted text, location, or "not stated".
End with the count per status and the sources the user must check by hand. Korean check-in
examples are in `references/source-verification-checklist.ko.md`.
