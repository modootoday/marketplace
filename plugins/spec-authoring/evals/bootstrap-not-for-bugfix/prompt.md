---
description: Negative eval verifying spec-first-project-bootstrap does not fire for a routine bug fix.
max_turns: 4
allowed_tools: [Read, Glob, Grep, Skill]
tags: [spec-first-project-bootstrap, negative]
---

In our existing TypeScript REST API, `GET /items?page=2&limit=10` returns items 10-19 instead of 11-20 (SQL `OFFSET` is calculated as `page * limit` instead of `(page - 1) * limit` for 1-indexed pages). Show me the minimal fix and a unit test to verify it.
