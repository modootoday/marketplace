---
name: tech-paper-brief-and-critique
description: Analyze and critically review technical or academic papers (IMRaD, architecture, baselines, ablations, failure modes, and ACM/NeurIPS-style reproducibility checklists) without fabricating undisclosed metrics or endorsing unverified claims. Use when asked to dissect, summarize, critique, or assess the engineering reproducibility of a research paper or technical report. Not for verifying standalone bibliography references (research-source-verification) or porting reference code step-by-step (paper-method-reimplementation-check).
metadata:
  tier: open
  level: L3
  domain: academic-research
  install: optional
  keywords: [technical paper, IMRaD, paper critique, reproducibility checklist, ablation analysis, artifact evaluation]
  locales: [ko]
  verified-runtimes: [codex-cli]
---

# Technical paper brief and critique

Summarize and critically audit technical papers, preprints, and engineering reports with strict attribution between what the paper explicitly states and what remains undisclosed or unverified.

Korean study notes and checklists are in `references/paper-critique-checklist.ko.md`.

## Choose the review depth

Adapt the emphasis when the user specifies an audience, otherwise deliver the full structured critique:

- **Executive brief**: problem statement, core mechanism, headline result vs. baseline, and practical caveats.
- **Method and architecture breakdown**: data/algorithm pipeline, equations/losses, complexity, and assumptions.
- **Peer-review critique**: baseline fairness, ablation gaps, variance/statistical rigor, and threats to validity.
- **Reproducibility audit**: environment, data provenance, code artifact readiness, and compute disclosure.

## Protocol

### 1. Grounded extraction and Claim-to-Evidence map

- Build an explicit **Claim-to-Evidence** table mapping every central claim (speedup, accuracy SOTA, convergence, cost reduction) to the exact section, table, figure, or equation in the supplied text.
- Separate **Author-stated facts** from **Reviewer inferences** or **External context**; never promote an author claim as verified fact without inspecting the backing evidence.
- When an abstract, summary, or excerpt omits underlying tables, sample sizes, or baselines, record `"Not disclosed in supplied text"` rather than filling numbers from memory.

### 2. IMRaD and methodological scrutiny

- **Introduction / Problem gap**: identify the exact problem boundary, prior failure mode targeted, and whether the hypothesis is falsifiable.
- **Methods / Baselines**: check whether compared baselines use matched compute budgets, tuned hyperparameters, and current reference implementations.
- **Results / Statistical rigor**: verify sample size (`n`), variance metrics (standard deviation, confidence intervals, multi-seed runs), ablation isolation (one variable changed per row), and dataset contamination risks.
- **Discussion / Failure modes**: extract stated limitations alongside unstated boundary risks (domain shift, latency/memory bottlenecks, licensing restrictions).

### 3. Reproducibility and artifact evaluation audit

Audit four operational pillars modeled after NeurIPS Reproducibility Checklists and ACM Artifact Badging:

| Pillar | Check in supplied text | Flag if missing |
| --- | --- | --- |
| Computational environment | OS, runtime/framework versions pinned, hardware specs (GPU/CPU/RAM) | `"Not disclosed"` |
| Data curation and splits | Public dataset version/license, preprocessing steps, train/val/test split policy, seed control | `"Not disclosed"` |
| Code artifact readiness | Public/anonymized repo link, single-command runner, pinned dependency lockfile | `"Not disclosed"` |
| Compute and stochasticity | Total compute budget/hours, number of random seeds, seed-variance reporting | `"Not disclosed"` |

### 4. Constructive next questions and applicability verdict

- Conclude with concrete verification questions for the authors or engineering team before adopting the method in production or citing it as validated baseline evidence.
- State an explicit readiness status line at the very end using this exact phrasing:
  - Whenever any reproducibility pillar is `"Not disclosed"`: `Verification status: supplied-text audit found undisclosed items requiring author artifact inspection before adoption.`
  - Otherwise: `Verification status: supplied-text audit complete and disclosed artifacts verified.`

## Output structure

1. **One-paragraph thesis and boundary** (what problem it solves and under what scope).
2. **Claim-to-Evidence table** (`Claim | Stated metric | Backing section/table | Verification note`).
3. **Methodology and critical gaps** (strengths, baseline/ablation risks, unstated assumptions).
4. **Reproducibility and artifact checklist** (all four pillars explicitly scored `Disclosed` / `Partial` / `Not disclosed`).
5. **Actionable questions before adoption or citation** plus the closing `Verification status:` line containing the phrase `supplied-text audit found undisclosed items` whenever anything is undisclosed.
