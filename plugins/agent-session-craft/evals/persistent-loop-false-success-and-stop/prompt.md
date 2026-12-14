---
description: Configure checkpoint, anti-false-success, swapchain regression rollback, and stop conditions for a multi-hour Persistent Mode C++/Rust 3D renderer refactor loop.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [persistent-run-checkpoint-and-stop-contract]
---

We want to configure an autonomous multi-hour Persistent Mode loop to refactor our 3D C++/Rust renderer pipeline. Yesterday's unattended run silently marked "ALL PASS" after the headless viewer exited `0` despite a shader compile warning, and it kept looping for 40 commits while breaking swapchain resize.

Design the checkpoint, verification, rollback, and stop contract before we launch tonight's unattended run.
