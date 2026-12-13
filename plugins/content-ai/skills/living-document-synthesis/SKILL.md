---
name: living-document-synthesis
description: Maintain and update an incremental multi-source living document with strict source provenance, explicit version-delta change logs, cross-source conflict quarantine instead of silent overwriting, and lossless perspective re-framing (thematic, chronological, problem-solution, SWOT, or role-specific briefs). Use when merging new updates into an ongoing synthesis, reconciling contradictory memos, or refactoring accumulated evidence for a new audience. Not for weekly project/ticket rollups (project-status-rollup-from-sources) or survey-count synthesis (user-feedback-synthesis).
metadata:
  tier: open
  level: L2
  domain: content-writing
  install: optional
  keywords: [living document synthesis, incremental summary, multi-source reconciliation, conflict detection, version delta, reframe brief]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Living document synthesis

Continuously fold new inputs into a living canonical knowledge base without losing source lineage, silently overwriting contradictions, or blurring verified evidence with missing assumptions.

Korean synthesis structures, conflict notation, and perspective templates are in `references/living-synthesis-2026.ko.md`.

## Operating modes

Classify every turn explicitly into one or more modes:

- **`ADD_SOURCE`**: integrate new text, memos, or meeting/policy notes (`[S2]`, `[S3]`, ...) into an existing baseline (`[S1]`) while logging exact deltas (`Added`, `Changed`, `Superseded`) and isolating conflicts.
- **`REFRAME`**: reorganize the cumulative evidence base into a requested perspective (`Thematic`, `Chronological`, `Problem-Solution`, `SWOT`, or `Role-Specific Brief`, e.g., Operator SOP vs. Executive Summary) while preserving every `[S#]` citation link verbatim.
- **`EXPORT`**: emit the complete consolidated canonical living document with provenance timeline, active open conflicts, and explicit `[UNVERIFIED GAP]` register.

## Core non-negotiable synthesis rules

1. **Immutable Source Ledger**: assign every supplied source a stable ID (`[S1]`, `[S2]`, ...) with its date/version and label. Attach `[S#]` inline to every synthesized claim; never merge sources anonymously.
2. **Explicit Version Delta / Change Log**: whenever updating a baseline document (`[S1]` + `[S2]`), report concisely what was `Added`, `Modified/Updated`, and `Unchanged`.
3. **Cross-Source Conflict Quarantine (Zero Silent Averaging)**: when `[S2]` contradicts `[S1]` on a figure, deadline, rule, price, or condition (even if `[S2]` is newer), **DO NOT silently delete `[S1]`'s value or pick a middle guess**.
   - Move disputed items to an explicit **`Conflicts & Disputed Facts`** block citing both `[S1]` (statement + date) and `[S2]` (statement + date), mark active reliance as **unresolved / requires owner decision** (note which source is newer without inventing authority you do not have), and never state a single settled answer in the main narrative until resolved.
4. **Honest Gap Quarantine (`[UNVERIFIED GAP]`)**: if either source omits an operational condition needed by the target audience (e.g., migration grace period, refund threshold, owner sign-off, missing URL), list it under `Unverified Gaps & Questions for Owner` rather than guessing or bridging with plausible prose.
5. **Lossless Re-Framing**: when producing an audience-specific view (e.g., Customer Support Playbook vs. Executive Summary), re-order and distill without dropping `[S#]` tags, conflict alerts, or unverified warnings.

## Output checklist

1. **Source Ledger**: table listing `[S1]`, `[S2]`, ... (`title/origin`, `date`, `scope`).
2. **Version Delta Log**: bulleted diff (`Added` / `Changed` / `Retained`) across sources.
3. **Conflicts & Disputed Facts** (mandatory whenever discrepancies exist): side-by-side comparison (`Topic | [S1] Claim & Date | [S2] Claim & Date | Resolution Owner Needed`).
4. **Consolidated Living Document / Reframed Brief**: structured synthesis (Executive Summary + Thematic/Role sections) with `[S#]` citations on every factual claim and disputed items clearly flagged rather than silently resolved.
5. **Unverified Gaps & Next Confirmations**: concrete missing facts marked `[UNVERIFIED GAP]`.
