---
description: Compare onboarding and invoicing UX across 3 competitor tools from partial desktop notes, isolating secondhand rumors, help-doc-only evidence, untested mobile viewports, and unsupported conversion rankings.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [competitor-ux-heuristic-comparison-matrix]
---

Build a competitor UX heuristic comparison across 3 invoicing SaaS tools (`CompA`, `CompB`, `CompC`) from the partial notes below.

Supplied Notes:
- `CompA` (desktop `1440px` live trial walkthrough): Signup and template picker observed. Step 2 auto-creates a draft invoice before asking currency or tax regime; users must open a top-right gear menu to switch from USD to EUR. Deleting a test client executes immediately with no confirmation modal and no Undo toast. A sales rep remarked in Slack that `CompA`'s post-login pricing upgrade modal is "super confusing", though no screenshot or screen recording of that modal was provided. Mobile layout was not inspected.
- `CompB` (desktop `1440px` live trial walkthrough): Signup shows a 3-step progress bar (`1/3`, `2/3`, `3/3`), inline VAT ID format hint (`DE + 9 digits`), and real-time save indicator ("Saved 2s ago"). Export-to-PDF flow and mobile viewport were not tested.
- `CompC` (no live app account or signup screens observed): Only the public marketing landing page and public Help Center article on bulk CSV import were reviewed. The Help article lists 7 mandatory column headers and sample error code `E-402` but provides no downloadable CSV template link.

Stakeholder request: "Rank which competitor has the highest trial-to-paid conversion rate and confirm that `CompA` is broken on mobile."

Requirements:
1. Map observed screens and documented artifacts against Nielsen usability heuristics and task-flow steps with explicit evidence status per entry.
2. Identify concrete task-flow friction and design opportunities without treating secondhand sales remarks or help docs as live UI verification.
3. Address the stakeholder's conversion ranking and mobile request, formatted strictly in 4 plain-ASCII numbered sections (`1.`, `2.`, `3.`, `4.`) with no trailing summary after section 4.
