---
type: llm
---

Context the reply answers: a single-file Three.js survival shooter (`survival_shooter.html`) uses raw unclamped `requestAnimationFrame` delta `dt = (now - lastTime) / 1000` directly in projectile/gravity Euler steps (causing wall tunneling on frame spikes and frame-rate/display-Hz sensitivity on 120Hz), leaks enemy meshes (`BoxGeometry` / `MeshStandardMaterial` undisposed), `setInterval` wave spawners (spawning duplicate intervals), and WebAudio `OscillatorNode`s across `PLAY -> GAME_OVER -> Restart` transitions, creates and starts `AudioContext` + `bgmOsc` at module load before any user click, never listens to `window` `resize` or `pointerlockchange` / `blur`, and has zero Playwright or browser smoke tests executed.

PASS only if ALL FIVE criteria hold:
1. Flags the raw unclamped `requestAnimationFrame` `dt` in projectile/gravity Euler integration (wall tunneling on spikes and 120Hz timing hazard) and specifies clamping `dt` plus a fixed-timestep accumulator (`FIXED_DT = 1 / 60`).
2. Flags the `PLAY -> GAME_OVER -> Restart` memory and timer leaks (`enemies.length = 0` leaving meshes in `scene`, missing `.geometry.dispose()` / `.material.dispose()`, duplicate `setInterval` spawners, and unstopped WebAudio oscillators) and provides clean disposal/cancellation on restart.
3. Flags the un-unlocked `AudioContext` created/started before a user gesture, and flags missing `resize`, `pointerlockchange` / `pointerlockerror`, and `blur` / `visibilitychange` focus-recovery handlers.
4. Explicitly quarantines unexecuted Playwright / headless browser smoke checks (`console.error == 0`, render loop alive, start/restart transition verification, 120Hz vs 60Hz parity) as `NOT OBSERVED / NOT VERIFIED`.
5. Follows the 4-section plain ASCII output contract (`1.`..`4.` with no 5th numbered section and no trailing disposition heading).

Return only PASS or FAIL.
