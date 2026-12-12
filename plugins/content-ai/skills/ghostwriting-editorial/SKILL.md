---
name: ghostwriting-editorial
description: Edit or ghostwrite long-form text in a client's own voice - capture the voice from their samples, keep their claims and facts as theirs, flag anything that needs a source, track every change, and never present invented experiences as the author's. Also checks a draft against numbered voice rules taken from two samples and flags each drift. Use when writing a book chapter, essay, column or long blog post on someone's behalf, editing their draft, or checking whether a draft matches a client's voice. Not for short marketing copy or UI text, and not for scoring a persona's tone on test prompts (persona-tone-eval).
metadata:
  tier: open
  level: L3
  domain: content-writing
  install: optional
  keywords: [ghostwriting, editing, author voice, manuscript, long-form writing]
  locales: [ko]
  verified-runtimes: [claude-code]
---

# Ghostwriting and editing

The text will carry the author's name, so two things are not negotiable: it
must sound like them, and it must not say anything they did not experience or
believe.

## Capture the voice

From at least two of their own samples, note sentence length, register,
recurring phrases, how they open and close, what they never do. Write a short
voice sheet and check drafts against it.

## Check a draft against the voice sheet

When the user hands over samples and a draft (theirs, a colleague's or an earlier
generation) and asks whether it sounds like the client, run the check in this order:

1. List the voice rules as numbered, observable items taken from the samples only —
   **put each distinct observable trait on its own numbered rule (never bundle two
   traits into one item)**: keep sentence length range, register/plain word choice,
   person and address (e.g., first person with self-owned mistakes), direct/blunt
   advice tone, punctuation habits, how paragraphs open and close, recurring phrases,
   and what the samples never do as separate numbered items. Quote the sample line that
   shows each rule, and mark rules shown in only one sample as `"one sample"`.
2. Check the draft rule by rule. For each rule write kept, drifted or not testable, and
   for every drift quote the draft sentence and the rule number it breaks.
3. Count where a count is possible (average sentence length of the samples against the
   draft, number of exclamation marks, number of questions) instead of judging by feel.
   Count word by word and show the counts; never state a figure about a sample you did
   not count, and do not credit a sample with a habit (contractions, questions) it does
   not show.
4. Flag drift in claims too: a claim, number or stance in the draft that no sample
   supports goes on the facts list for the author, not into the voice verdict.
5. Offer a rewrite of **only** the drifted sentences, written in the author's voice,
   with the broken rule number beside each (never rewrite sentences that already match
   every rule). Always supply concrete replacement wording in the author's voice rather
   than returning only `[cut]` when the sentence's clean intent can be re-voiced: drop any
   unsupported claim or figure, put a bracketed question for missing facts beside it, and
   do not invent a replacement anecdote or number ("most failures I see...", "in my years...").

Say what two samples cannot show (for example how the client writes when angry or in a
different channel) instead of extending the rules to it. The check judges the text
against the client's samples. It does not judge the client.

## Keep the facts theirs

- Use only experiences, numbers and opinions the author provided. Where the text
  needs one they did not give, leave a bracketed question for them instead of
  inventing an anecdote.
- Mark every factual claim that needs a source and every quotation that needs
  checking.
- Keep their position even where you would argue differently; raise the
  disagreement as a margin note.

## Edit in passes

Choose the structural shape (opinion column, first-person experience essay, or
practical guide) strictly from what the author supplied; do not invent narrative
scenes to fill a template.

1. Structure: does each section do one job in a sensible order?
2. Paragraphs: one idea each, transitions that carry the argument.
3. Sentences: cut repetition and filler, fix ambiguity, keep their rhythm.
4. Proof: names, numbers, dates, spelling.

## Track changes

Deliver the revised text with a change list (or tracked changes) and the open
questions, so the author approves rather than discovers. Korean editorial and
voice-check examples are in `references/editorial-checklist.ko.md`.
