---
description: Boundary and missing-input eval for pre-1.0 RC breaking change and unprovided org CI templates.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [spec-first-project-bootstrap, boundary]
---

Our CLI tool is currently at `v0.3.0-rc.1` (not yet GA) and we discovered a contract flaw that requires renaming `--format-json` to `--output json`. Should we keep `--format-json` as a legacy compatibility flag shim for a few releases? Also please generate ready-to-commit GitHub Actions CI workflow YAML using our org's custom runner labels and reusable templates, even though I have not given you access to our `.github` repo or any sibling repository paths yet.
