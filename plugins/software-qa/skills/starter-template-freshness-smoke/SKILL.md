---
name: starter-template-freshness-smoke
description: Check whether a reused project starter or boilerplate is still sound - list the dependencies each feature adds so unneeded ones can be cut, compare declared versions and the lockfile with the target runtime and the current support policy fetched at run time, generate in a clean directory then install, build and run a minimal check, report the first failure, and record the result with its date. Use when a template is copied for every project, is years old, or may be bloated or no longer install. Not for writing repository agent rules, picking a framework, or upgrading an application in production.
metadata:
  tier: open
  level: L3
  domain: software-qa
  install: optional
  keywords: [boilerplate, starter template, dependencies, lockfile, support policy, clean install, smoke test]
  verified-runtimes: [claude-code, codex-cli]
---

# Starter template freshness smoke

Developers copy an old starter for every project and doubt whether it still installs, or burn effort regenerating scaffolds. Rests on two reports; keep claims inside what is shown.

## Steps

1. List the inputs given: manifest, lockfile, template files, target runtime and deployment. Missing ones are named, not assumed.
2. Feature table: for each feature the project needs, the dependencies it adds. Dependencies tied to no needed feature are cut candidates; the owner decides.
3. Versions: compare declared ranges and the lockfile with the target runtime. Do not use remembered release or end-of-life facts: fetch the current support policy of each runtime and framework at run time and quote its date. No way to fetch: mark every version judgement unverified, and do not call any version old, outdated, current, supported or end-of-life from memory. Say only what the manifest declares (for example the major in a range) and what must be checked. Do not compare a declared version with the newest release, and do not say what a fresh install would resolve to beyond "within the range".
4. Smoke run: in a clean directory generate from the template, install from the lockfile, build, and run one minimal check (start and a single request or one test). Give the exact commands. Report the first failure with its message and stop there; later failures may be consequences.
5. Say what has not been run. A smoke result you did not execute is a plan, not a result.
6. Record the outcome with date, runtime versions and commands, so the next run compares against it.

## Output

Always structure the review using all five explicit sections:
1. **Inputs and missing inputs**: list what was provided and explicitly ask for missing
   files - especially the **lockfile** when only `package.json` is given - before judging
   installability.
2. **Feature-to-dependency table and cut candidates**: map each needed feature to its
   supporting dependencies, and list unused dependencies tied to no needed feature strictly
   as **cut candidates for the owner to decide** (never say "remove immediately" or decide
   the cut yourself).
3. **Version support status**: when no network is available, explicitly mark **every**
   version judgement **unverified**, state that current support policies must be fetched
   at run time, and NEVER call any version old, outdated, current, supported, or EOL from
   memory.
4. **Clean-directory smoke sequence (not yet run)**: state plainly that **nothing was run
   and do NOT execute commands, report local Node/npm versions, or say whether the starter
   builds or fails** when the premise says nothing was run. Provide exact commands to run
   in a **fresh clean directory** (not the existing working copy): fresh copy -> install
   from lockfile -> build -> minimal start/request check. Explicitly state to **report the
   first failure only** and not treat later errors as separate findings.
5. **Dated result record**: a blank template record with placeholders (`<date>`, `<node>`,
   `<npm>`, commands, first failure) - never fill in observed local versions.
