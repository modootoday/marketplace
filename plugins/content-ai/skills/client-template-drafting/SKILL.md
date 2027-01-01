---
name: client-template-drafting
description: Draft a proposal, report or press release from one client's own template, rules and decisions log - keep every earlier decision the client made, fill only facts the user supplied, and list every placeholder left unfilled instead of inventing numbers, quotes or dates - then check the draft against the template's required sections. Also builds a new proposal from earlier approved documents with a source line per section, stale facts flagged and old client names replaced. Use when the user asks to write a proposal, monthly report, press release or client document in a client's format, to reuse a client template for a new project, or to assemble a proposal from past approved proposals. Not for checking finished copy against a rulebook or for writing without a template.
metadata:
  tier: open
  level: L3
  domain: content-writing
  install: optional
  keywords: [client template, proposal draft, report draft, press release, decisions log, agency, placeholder, client format]
  verified-runtimes: [claude-code, codex-cli]
---

# Client template drafting

Drafting from a client template fails in two quiet ways: the model fills a
gap with a plausible number, quote or date, and it forgets a decision the
client already made ("we never say 'solution'", "results are reported
against last year, not last month"). Both cost a round of client
corrections. This skill keeps the draft inside what the client and the user
have actually supplied.

This skill is a template. The company supplies the client pack; the skill
fills it and lists what is still missing.

## Inputs the company supplies

A client pack per client (template: `references/client-pack-template.md`):

- **Document template**: sections in order, each marked required or
  optional, with length and format limits.
- **Client rules**: terms, tone, banned and required phrasing.
- **Decisions log**: dated decisions from earlier rounds, each with who
  decided. Later entries win over earlier ones.
- **Facts for this document**: figures with their period and source, names
  and titles, dates, quotes approved by the person quoted.

Use one client pack. If facts or rules from another client are in the
conversation, do not use them.

## Procedure

1. Read the decisions log first and list the decisions that affect this
   document type. These override the template defaults where they conflict.
2. Map each supplied fact to a section. A fact without a source or period
   is used only with a placeholder asking for it.
3. Draft section by section in template order. Where a fact is missing,
   insert a visible placeholder: `[MISSING: what is needed, who can supply it]`.
   Table cells too: never "n/a", "not available" or a dash for a missing value.
   Never invent figures, quotes, customer names, dates or results.
4. Apply the client rules to the wording.
5. **Check** the draft:
   - every required section present and within its limits;
   - every decision from step 1 respected (list each with where it applies);
   - every number and quote traceable to a supplied fact;
   - no placeholder hidden in prose; all are in the bracket form.

## Assembling from past approved documents

When the user has no template but pastes earlier approved proposals or collateral and
asks for a new proposal for another client, treat the old documents as the source pack:

1. Give each source document an id (S1, S2) with its title, approval date if stated, and
   who approved it. A document with no approval on record is used only after a question.
2. Reuse text from approved passages only. Every section of the new proposal ends with a
   source line: `Source: S1 section 2` or `Source: new, supplied by user`. A sentence
   that comes from nowhere is cut or turned into a placeholder, and the section then
   says `Source: none, placeholder`. No section, heading block or summary goes without
   a source line.
3. Flag stale facts before reuse: dates, prices, product names and versions, team names,
   customer counts, claims about the current year. A fact older than the new proposal's
   date, or that the new brief contradicts, is listed as stale with the source and the
   question that would refresh it. It is not silently carried over or silently updated.
4. Replace the old client's names, contacts, project names and figures with the new
   client's. List every replacement. Search for the old name in the final text and for
   its short forms and possessives; a leftover is a finding. Placeholders and notes
   inside a section are body text too: write `[MISSING: a result for this client]`,
   never "[result for Harbor Cafe Group]". Old names appear only in the source and
   replacement lists after the proposal.
5. Where the two sources disagree (price, scope, term), show both and ask which holds.
6. Check the new client's requirements one by one against the sections that answer them,
   and list any requirement with no source-backed answer.

Output: the proposal with source lines, then a stale-facts list, a name-replacement list
and the unanswered requirements. Prices, discounts and commitments are never composed
from old figures; a person with authority sets them.

## Stop and hand to a person when

- a required section cannot be written without facts nobody supplied;
- the decisions log conflicts with the template or with itself;
- the document makes a commitment (price, deadline, guarantee) not in the facts;
- a quote is attributed to someone without their approval on record.

## Output

1. The draft, with placeholders in place.
2. Decisions applied: decision, date, where it shaped the draft.
3. Check results against the template's required sections.
4. Unfilled placeholder list, last: section, what is needed, who can supply it.

A banned term never appears anywhere in the reply, not even in the decisions or check notes;
refer to it as "the banned term (decision of <date>)". Do not add outside facts, such as
holiday dates or market figures, to the draft or the notes. Differences and percentages
computed from two supplied figures are fine; show the inputs.
