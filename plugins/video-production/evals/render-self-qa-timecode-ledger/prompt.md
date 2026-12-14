---
description: Design an audiovisual self-QA ledger and targeted window re-render loop for a Blender/Remotion explainer where headless ffmpeg exited 0 despite lighting, camera clip, and 350ms audio desync defects.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [audiovisual-render-self-qa-loop]
---

We just ran a headless Blender + Remotion + ffmpeg render pipeline for a 30-second 3D explainer video and the CLI returned `exit 0`. However, a quick spot-check turned up three defects:
1. A sharp lighting pop around `00:04`.
2. The camera clips through a wall around `00:11`.
3. Narration audio lags behind the matching SFX hit by `350ms`.

No actual rendered frames, video files, or audio tracks are attached to this prompt. How should we run an automated self-QA and fix pass without re-rendering the entire 30-second timeline blindly from scratch?
