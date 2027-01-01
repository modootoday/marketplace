---
name: release-note-from-change-evidence
description: Write release notes or support articles from developer notes, tickets, pull requests and diffs so that every claim cites a ticket, PR or note, unsupported claims are cut, UI and screen names appear only if they come from a screenshot, a string in code or the docs, and missing facts become questions instead of inventions. Use when someone asks for release notes, a changelog entry, a what's-new post or a support article from scattered dev notes, ticket titles or a diff. Not for marketing copy, ad claims or release notes for changes with no source material at all.
metadata:
  tier: open
  level: L3
  domain: content-writing
  install: optional
  keywords: [release notes, changelog, support article, tickets, pull requests, evidence, screen names]
  verified-runtimes: [claude-code, codex-cli]
---

# Release note from change evidence

AI drafts of release notes invent screen names and pad vague dev notes into confident
claims. A note is only as good as the evidence behind each line.

## Steps

1. Collect the evidence the user gave: dev notes, ticket or PR ids and titles, diffs,
   screenshots, UI strings, docs. List each source with its id.
2. Turn each source into one candidate line. Attach the id (for example #412) to every line.
   A line with no id or note behind it is removed or turned into a question.
3. Use UI names only if they come from a screenshot, a string in code or the docs. Otherwise
   write a neutral description and explicitly mark ALL missing identifiers: both the
   **feature/control name** (for example the filter, button, or menu name), the **screen
   name**, and the **ticket id**, e.g. "a new filter on the dashboard [filter name, screen
   name and ticket needed]". Never invent a menu, tab, button or filter name, and never ask
   only for the screen name while forgetting the feature/control name itself.
4. When a note is vague ("performance improvements"), do not write any number, percentage,
   timing or specific action claim. Place it ONLY in **Not ready to publish** with a marked
   placeholder and the exact question that blocks it (what got faster, measured change,
   affected action, and ticket id), so no publishable section contains an unsupported claim.
5. Output using these explicit sections in order (omit none; write "None supplied" if empty):
   - **Fixed** (only items with a ticket/PR id, citing the id on every line and describing
     the user-visible fix plainly, not internal code).
   - **New** (neutral descriptions marked `[<feature/control> name, screen name and ticket
     needed]` whenever no screenshot, code string, or ticket exists - e.g. `[filter name,
     screen name and ticket needed]`).
   - **Known issues** (only what the sources state).
   - **Not ready to publish** (vague claims held back pending measured evidence and ticket).
   - **Questions for the author** (one bullet per missing fact: BOTH the feature/control name
     such as filter name AND screen name AND ticket id for any unnamed UI addition, plus
     measured change, affected action and evidence/ticket for any vague performance note,
     naming the line each question blocks).
6. Before finishing, verify every claim in **Fixed** and **New** traces to a listed source
   and zero invented UI names, numbers or performance claims appear anywhere in the note.

Read `references/evidence-table.md` for the line format and a worked example.
