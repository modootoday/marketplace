---
name: pile-migration
description: Migrate accumulated design documents into a schema by reading their actual sentences to decide which overlapping document is current, superseded, or an unconfirmed experiment rather than picking the newer date. Use when normalizing a document set, resolving which of two docs on the same subject is current vs superseded, or triaging a standing rule against a newer trial/experiment. Not for writing a new single document or bulk-moving files by filename without reading their contents.
metadata:
  tier: open
  level: L3
  domain: spec-writing
  install: optional
  keywords: [document migration, dossier, document triage]
  verified-runtimes: [claude-code, codex-cli]
---

# Migrating a pile you did not write

The tooling proves what it can and stops. Filenames give ids and kinds,
directories give domains, git gives the timeline, and someone's frontmatter or
prose gives the relationships that were already written down. Everything left is
a judgement, and judgements come from reading the document.

Your job is the reading. Three rules make it safe.

## First decide what these files even are

Before any of the rest, the discovery stage hands you every document-shaped file
in the repository with no opinion about it. Your first pass decides, per file:
is this a design document at all, and if so of what kind.

Nothing in the signals decides it for you. A leading timestamp appears on
proposals and on meeting notes. Frontmatter appears on published pages and on
internal rules. A file in a directory called `docs` may be a public manual and a
file in `notes` may be the only record of an architecture decision.

Classify from the content, and be willing to answer "not a design document" for
most of them. A migration that sweeps every markdown file into the schema
produces a tidy directory full of things that do not belong there.

Write the verdict as one line per file, `kind` naming a configured kind or
`none`. Everything downstream reads that file, so a document you admit here is
carried through regardless of where it sits or what it is called, and a document
you leave out is not silently reconsidered later.

## A status is not always where you look for it

Frontmatter and a prose line are two of the places a pile declares status. There
are others, and they are easy to miss because a search for them comes back
clean: a metadata table (`| Status | Draft |`), a status appended after a
timestamp on the same line, a word inside a header that also carries the owner
and the scope.

Measured on the reference migration: after classifying every document that
declared a status, 22 documents in the batch treated as declaring none turned
out to declare one in a table, and 7 of them carried an evidence sentence
saying the opposite. The verdicts held; the evidence was wrong, which in this
pipeline is the same kind of failure.

Search the header for the word, not for a shape.

## Read the document before deciding anything about it

Not the title, not the headings, not the commit subjects. Those are in the
dossier because they help you orient, not because they are evidence. A plan
whose filename says `migration-plan-v2` may be a superseded draft, an accepted
decision, or a record of something abandoned, and only the body says which.

Word overlap is not a relationship. Two documents sharing the word `billing`
share a word. What connects them is one saying it replaces the other, or
building on its conclusion, or contradicting it — and that is a sentence you
have to find.

## Record the evidence, in the decision

Every decision carries the reason it was made, quoting or citing the part of the
document that supports it. A decision with no evidence is refused by the apply
stage, and rightly: an unexplained judgement cannot be reviewed, and a
normalised pile of unexplained judgements is worse than the pile you started
with, because it looks authoritative.

Good evidence is specific: "closing section says superseded by the Phase 3
rewrite, which is document X", not "seems old".

## Find the register before you judge any of them

Most piles contain one document that records what happened to the others: a
change log, a roadmap with a history section, a status table, a release note.
It is usually the document the others cite, and it is usually the only place the
answer was written down.

Find it first, because **a document's own header goes stale and the register does
not**. Nobody edits a brief after finishing the work it describes; they record
the completion where completions are recorded and move on. A header saying
"waiting" four months after the work shipped is the normal state of a pile, not
evidence of anything.

Measured on the reference migration: of six briefs, three still said "waiting"
or "not yet written" in their own headers, and the roadmap's change register
recorded all three as complete, naming the successor document for each. Judging
from the documents alone would have left half the cluster undecided; judging
from file existence would have got it wrong in the other direction, because the
paths they scoped had been relocated by an unrelated reorganisation.

When the register and the document disagree, the register wins and you say so in
the evidence. When there is no register, say that too -- it is the difference
between "no one recorded this" and "no one did this".

## Search the window the document was alive in, first

A document has two dates history can prove: when it first appeared and when it
was last edited. Between them is the only period it was demonstrably being
worked on, and commits in that window touching the paths it names are the
tightest evidence available that the work described actually happened.

The derivation searches that window first and only widens when it comes back
empty, recording that it widened and why. Take the widening seriously: a plan
whose named areas were untouched while it was live, and only changed months
later, is a plan the area moved on without. That is a different story from one
whose window is full of commits naming its own sections.

Measured on the reference repository's 1,517 documents: 739 matched inside their
own window, 128 needed widening, and 650 matched nothing at all -- either they
name no paths or nothing ever touched the paths they name.

None of this decides anything. The candidates arrive with dates, subjects and
the path that matched, and whether any of them is this document being carried
out is yours to read. A commit touching the area is not the plan being executed,
and the plan may have been executed under a name that shares no words with it.

## Judging whether the work happened

A plan says what was going to be done. Whether it was is a separate question,
and the dossier carries three kinds of evidence for it. None of them is an
answer.

| Evidence | Reads as done | Reads as abandoned | Neither by itself |
| --- | --- | --- | --- |
| paths the document names still exist | supports | — | a path can exist and hold something else entirely |
| commits touched those paths after it was written | supports | — | the area moved on without following this plan |
| a commit subject cites the document | strong | — | citing is not completing |
| named paths are missing | — | supports | the work landed somewhere else under another name |
| checkboxes unchecked | — | supports | many documents never used them |
| a register records it complete | strong | — | it may record a partial scope; read which |

Read the document and see which story it tells, then check the evidence against
it. When they disagree, the disagreement is the finding: say the plan claims one
thing and the tree shows another, and leave the status empty.

**A missing path is not proof of abandonment**, and a present path is not proof
of completion. Both are common when work was done under a different name.

## When you cannot tell, say so

Leave the field empty and note why. An empty status means nobody has decided
yet, which is true and visible. A guessed status means the check that would have
caught the gap now sees a value and stays quiet.

Do not resolve ambiguity by picking the more recent document, the longer one, or
the one with better formatting. Recency is not currency: a document from last
week can be an abandoned experiment and one from last year can be the standing
rule.

## Working order

1. **Group before deciding.** Take one subject cluster at a time. Documents about
   the same subject are decided together or not at all, because the question is
   which of them is current, and that has no answer document by document.
2. **Read the cluster in creation order.** The timeline is derived and reliable.
   Reading oldest first is how a supersede chain becomes visible.
3. **Decide the chain first, then the statuses.** Once you know what replaced
   what, most statuses follow.
4. **Leave the rest empty** and report how many.

## Never compress, never invent

The body crosses unchanged. If a document is too long for its limit, that is a
splitting decision made separately and deliberately — not something to solve by
trimming during a migration.

A free-text status carrying facts has those facts kept. The apply stage appends
them rather than dropping them, and you should check that it did.

## What "done" means

Not that every field is filled. Done is: every document read, every decision
carrying its evidence, and an honest count of what is still unknown. A migration
that reports 100 percent completion on a pile nobody could fully resolve has
resolved it by guessing.
