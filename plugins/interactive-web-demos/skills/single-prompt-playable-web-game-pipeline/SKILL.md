---
name: single-prompt-playable-web-game-pipeline
description: Design and audit code-driven playable browser games (Three.js, WebGL, Canvas 2D) generated in end-to-end agent sessions for fixed-timestep simulation loops, deterministic state-machine resets, input and audio unlock resilience, GPU asset disposal, and headless Playwright smoke verification. Use when building or reviewing single-prompt playable web games, browser 3D shooters, or canvas arcade demos. Not for data visualizations (interactive-3d-explorer-data-binding-check) or multi-hour game difficulty telemetry balancing across seeded bots.
metadata:
  tier: open
  level: L3
  domain: interactive-web-demos
  install: optional
  keywords: [threejs, webgl, canvas 2d, browser game, fixed timestep, state machine, pointer lock, webaudio unlock, dispose, playwright smoke]
  output-license: "the user's own browser game source; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Single-Prompt Playable Web Game Pipeline

Agent-generated browser games routinely pass a static glance while breaking under real play: un-clamped `requestAnimationFrame` deltas tunnel projectiles and run double speed on 120Hz panels, restarts leak Three.js geometries and `setInterval` timers, un-unlocked `AudioContext` stays silent, and `pointerlockchange` or `resize` locks out the player.

## Steps

1. Enforce fixed-timestep physics and frame-rate independence:
   - Compute `rawDt = (now - prev) / 1000` and clamp `rawDt = Math.min(rawDt, 0.05)` (or `0.1`) so tab-switch or GC stalls never explode integration.
   - Accumulate `accumulator += rawDt` and step simulation only in fixed quanta (`FIXED_DT = 1 / 60`) inside `while (accumulator >= FIXED_DT)` rather than feeding raw `dt` or per-frame increments directly into movement, projectile, or gravity Euler steps.
   - Optionally compute `alpha = accumulator / FIXED_DT` for render interpolation, ensuring 60Hz, 120Hz, and 144Hz monitors run identical simulation speed and collision steps.
2. Lock a deterministic lifecycle state machine with clean restart disposal:
   - Model explicit states (`READY -> RUNNING -> PAUSED -> GAME_OVER -> RESTART`) with guarded transitions so input handlers, spawners, and timers obey the active state.
   - Cancel active `requestAnimationFrame` / `setInterval` / `setTimeout` handles, clear entity arrays, stop/disconnect active WebAudio oscillators/nodes, and call `.geometry.dispose()`, `.material.dispose()`, and texture `.dispose()` on despawned or reset Three.js meshes to eliminate memory and duplicate-loop leaks across `RESTART`.
3. Harden input, viewport resize, and WebAudio autoplay unlock:
   - Gate `new AudioContext()` / `ctx.resume()` behind a real user gesture (`pointerdown` or `keydown`) rather than calling `start()` at module load under browser autoplay policies.
   - Listen to `window.resize` (updating `camera.aspect`, `camera.updateProjectionMatrix()`, and `renderer.setSize(...)` with clamped `devicePixelRatio`), `pointerlockchange` / `pointerlockerror`, and `blur` / `visibilitychange` (transitioning `RUNNING -> PAUSED` and releasing held key states) so players can always recover focus and aim.
4. Enforce headless browser smoke verification before claiming playable:
   - Require an automated Playwright or headless browser check verifying: zero `console.error` / `pageerror` events, active canvas render frames (`requestAnimationFrame` advancing and non-blank frame), start-play input transition, and `GAME_OVER -> RESTART` state reset without leaked timers or duplicate entities.

## Quarantine rules

- Mark unexecuted Playwright/headless browser smoke runs, unverified 120Hz vs 60Hz timing parity, unverified GPU memory/heap stability across repeated restarts, and untested pointer-lock/audio unlock interactions explicitly as `NOT OBSERVED / NOT VERIFIED`.
- Never declare a single-prompt web game playable or leak-free based solely on reading source code.

## Output

Deliver strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (do NOT use `#` or `##` Markdown headings like `## 1.`), in plain ASCII only, with NO 5th numbered section, NO trailing disposition heading, and NO concluding status line after section 4 (end section 4 immediately after the last quarantine item):

1. Simulation Loop and State-Machine Audit: table checking `dt` clamping/accumulator isolation, display-Hz independence, state transitions, and entity/timer/WebAudio/GPU disposal on restart.
2. Input, Viewport, and Audio Unlock Findings: concrete defects in WebAudio autoplay gating, `resize` projection/renderer sync, `pointerlockchange`, and focus/blur key-stuck recovery.
3. Engine and Lifecycle Fixes: ready-to-apply JavaScript/Three.js code fixes for the fixed-timestep accumulator, clean `dispose()` + `restart()` path, and browser input/audio resilience.
4. Browser Smoke and Runtime Verification (`NOT OBSERVED / NOT VERIFIED`): explicit quarantine of unrun Playwright smoke gates (`console.error == 0`, render loop alive, restart verified) and runtime checks.
