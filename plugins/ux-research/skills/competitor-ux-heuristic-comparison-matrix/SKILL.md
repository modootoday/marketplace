---
name: competitor-ux-heuristic-comparison-matrix
description: Compare competitor products across Nielsen usability heuristics and task-flow steps using supplied screenshots, walkthrough notes, or help docs, isolating observed UI friction from unverified user flows, unseen breakpoints, and live conversion claims as NOT OBSERVED / NOT VERIFIED and marking unclear state transitions as NEEDS CONFIRMATION. Use when a UX researcher or product designer audits competitor UX flows side by side from partial desk notes. Not for single-participant video hesitation timelines (usability-video-hesitation-and-tone-audit), SUS scoring (interview-sus-score), or IA sitemap generation (ia-sitemap-diagram).
metadata:
  tier: open
  level: L3
  domain: ux-research
  install: optional
  keywords: [competitor ux, heuristic evaluation, nielsen heuristics, task flow, comparison matrix, evidence isolation]
  output-license: "the user's own UX comparison notes and design audits; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Competitor UX heuristic comparison matrix

Competitor UX reviews go wrong when second-hand rumors, marketing landing pages, or desktop-only screenshots are treated as full end-to-end usability proof. Anchor every heuristic finding to directly observed task-flow evidence, flag ambiguous prerequisites, and quarantine every uninspected flow, breakpoint, or conversion claim.

## Quarantine rules

- Never rank competitors by conversion rate, retention, user preference, or market performance unless verified comparative telemetry is supplied; mark unmeasured performance claims `NOT OBSERVED / NOT VERIFIED`.
- Whenever logged-in screens, paywalled upgrade modals, mobile/responsive viewports, error states, or post-onboarding flows were not directly captured or tested, explicitly mark them `NOT OBSERVED / NOT VERIFIED`.
- When second-hand notes (such as sales anecdotes or partial help articles) lack live screen proof or prerequisite details, flag them as `NEEDS CONFIRMATION` rather than scoring them as confirmed UX defects.

## Audit checklist

1. Task-flow and heuristic mapping:
   - Evaluate supplied competitor flows against relevant Nielsen heuristics (mapping forced/premature creation before key settings or missing confirmation/undo to `Error prevention` and `User control and freedom`, progress/autosave cues to `Visibility of system status`, and missing templates/inline guides to `Help and documentation` and `Recognition rather than recall`).
   - Cite the exact observed screen, step, or documented artifact for every heuristic rating.
2. Evidence-status separation:
   - Label each matrix cell with its observation basis (`OBSERVED`, `DOC-ONLY`, `NEEDS CONFIRMATION`, or `NOT OBSERVED / NOT VERIFIED`) so marketing copy or secondhand remarks never masquerade as live UI testing.
3. Ambiguous transitions and missing prerequisites:
   - Flag unclear account requirements, missing templates, unverified permission rules, rumored modal behavior, and how documented error codes or upload workflows actually behave inside the live upload UI as `NEEDS CONFIRMATION` (keep these items listed in Section 3 even when uninspected live screens are also quarantined in Section 4).
4. Actionable UX differentiation hypotheses:
   - Propose testable UX improvements for the team's own product grounded strictly in observed competitor strengths and defects.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO unindented inner numbered lists inside sections 1-4 (use `-` bullets instead), NO trailing disposition heading, and NO concluding summary, verdict, or status line after section 4 (the very last line of your reply MUST be the final bullet inside section 4):

1. Competitor Heuristic and Task-Flow Matrix
- Markdown table comparing each competitor across observed task steps and Nielsen heuristics (`Competitor`, `Task Step / Heuristic`, `Observed Evidence`, `Friction or Strength`, `Evidence Status`).
2. Task-Flow Bottlenecks and Design Opportunities
- Bulleted breakdown of concrete UX friction patterns, strong reference patterns worth testing, and specific interface improvements grounded in observed flows.
3. Secondhand Claims and Unclear Flow Prerequisites (NEEDS CONFIRMATION)
- Bulleted list of rumored screens, help-doc gaps, and unverified prerequisite states marked `NEEDS CONFIRMATION`.
4. Uninspected Flows, Viewports, and Conversion Rankings (NOT OBSERVED / NOT VERIFIED)
- Bulleted list rejecting unverified conversion rankings and marking untested mobile viewports, logged-in flows, and uncaptured error states as `NOT OBSERVED / NOT VERIFIED`.
