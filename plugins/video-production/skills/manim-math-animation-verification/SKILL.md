---
name: manim-math-animation-verification
description: Audit programmatic Manim math and technical animation scripts for Manim Community (manim) vs 3b1b ManimGL (manimlib) API mixups, LaTeX MathTex/Tex macro and escaping validity, screen bounding-box and edge-clipping margins, label overlaps, deterministic run_time/Wait summation against audio cue sheets, and CLI quality flag parity (-ql vs -qh/-qk). Use when reviewing Manim scene code before or after rendering, debugging ImportError/NameError dialect collisions, or auditing timing sync and text clipping. Not for generating creative storyboard scripts, AI video generation, or claiming rendered video passes without inspecting actual render output.
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [manim, manim community, manimgl, mathtex, latex, bounding box, scene timing, animation verification, cli quality]
  output-license: the user's own Manim scripts and audit artifacts; the skill adds no third-party content
  verified-runtimes: [codex-cli]
---

# Manim Math Animation Verification

Manim Community (`manim`) and 3b1b ManimGL (`manimlib`) share similar class names while breaking silently or raising `NameError`/`AttributeError` when mixed, wide `MathTex` lines clip off the `[-7.11, +7.11] x [-4.0, +4.0]` camera frame, and uncounted `run_time`/`wait` steps drift away from narration cues. Audit dialect purity, LaTeX hygiene, bounding boxes, and exact timeline math statically, and mark any unrendered video or frame inspection as `NOT VERIFIED`.

## 1. Manim Community (`manim`) vs 3b1b ManimGL (`manimlib`) separation

Lock the codebase to one Manim distribution and flag every cross-dialect symbol:

- **Imports and base scene class**:
  - `Manim Community (CE)`: `from manim import *`, subclasses `Scene`, `MovingCameraScene`, `ThreeDScene`, `ZoomedScene`; configured via `config.frame_width` / `config.frame_height` / `config.pixel_width` / `config.pixel_height`.
  - `3b1b ManimGL`: `from manimlib import *`, subclasses `InteractiveScene` or `Scene`; uses `FRAME_WIDTH` / `FRAME_HEIGHT`, `manimgl` CLI, and OpenGL-specific shader/camera attributes.
- **Common cross-dialect API collisions to flag**:
  - `ShowCreation(...)` (ManimGL) vs `Create(...)` (Manim CE; `ShowCreation` removed in modern CE).
  - `InteractiveScene` (ManimGL) imported or subclassed alongside `from manim import *` (CE).
  - `ShowIncreasingSubsets` / `FadeInFrom` / `FadeOutAndShift` / `GrowFromPoint` legacy CE/GL signatures vs modern CE `FadeIn(mob, shift=...)`, `FadeOut(mob, shift=...)`.
  - `Tex` vs `MathTex`: in Manim CE, `MathTex` defaults to math mode (`align*`) whereas `Tex` defaults to text mode; in ManimGL, `Tex` defaults to math mode (`TexText` is text mode).

## 2. LaTeX compilation hygiene and screen bounding-box checks

Inspect `MathTex` / `Tex` strings and screen-space geometry without guessing visual layout:

- **LaTeX macro and string hygiene**:
  - Require raw strings (`r"..."`) so backslashes (`\frac`, `\text`, `\alpha`, `\begin{aligned}`) are not parsed as Python escapes (`\f`, `\t`, `\a`, `\b`).
  - Verify custom macros (`\vec`, `\mathbb`, `\DeclareMathOperator`, `siunitx`, `physics`) have matching `TexTemplate` `add_to_preamble(...)` packages in CE (`TexTemplate()`).
  - Check `substrings_to_isolate` / `tex_to_color_map` index stability when using `TransformMatchingTex` or `set_color_by_tex`.
- **Screen bounding-box and edge-clipping math**:
  - Always cite the exact default Manim CE 16:9 coordinate bounds: `frame_height = 8.0` (`y in [-4.0, +4.0]`) and `frame_width = 14.222` (`x in [-7.111, +7.111]`).
  - State **unconditionally** (never hedge with "close to or beyond" or "conditional"): any parent centered near `UP * 3.8` is only `0.2` units from the `+4.0` top boundary, so stacking ANY child label above it with `.next_to(parent, UP, buff=0.1)` places the child strictly past `y = +4.0` and clips it off-screen above the top frame edge (likewise flag `DOWN * 3.8` / `.next_to(..., DOWN, ...)` below `-4.0` and unscaled wide equations exceeding the `14.222`-unit frame width). Require clamping with `.scale_to_fit_width(min(eq.width, config.frame_width - 1.2))` and `to_edge(..., buff=0.5)` so `get_top()[1] <= 4.0 - safe_margin` and `get_right()[0] <= 7.111 - safe_margin`.
  - Require explicit width guards on long equations (`eq.scale_to_fit_width(min(eq.width, config.frame_width - 1.2))` or `max_width`) and verify `VGroup(...).arrange(DOWN, buff=...)` plus `.next_to(..., buff=...)` does not overlap adjacent labels, axes, or braces.

## 3. Deterministic timeline and audio cue sheet summation

Verify animation timing algebraically line by line:

- **Explicit duration ledger**:
  - Default `self.play(...)` `run_time` is `1.0` second unless overridden (`run_time=...`); `self.wait()` defaults to `1.0` second unless `self.wait(duration)` is passed.
  - Sum every `self.play(..., run_time=...)` and `self.wait(...)` interval sequentially from `t = 0.0`s to `t_end`s, noting `rate_func` (`smooth`, `linear`, `there_and_back`, `rush_into`, `rush_from`) and `lag_ratio` on `LaggedStart` / `AnimationGroup` (remember `AnimationGroup` total duration equals the maximum child `run_time` unless staggered via `lag_ratio`).
  - Compare both **individual cue durations** (`actual_duration_s` vs `target_duration_s`) AND cumulative timestamps `(cue_start, cue_end)` plus total scene duration against the narration/audio cue sheet. Explicitly state every deficit or overshoot (`delta_s = actual - target`), and double-check that every figure in the opening summary prose matches the computed cue-table arithmetic verbatim (for example, if summed script duration is `14.0s` vs target `18.0s`, state `-4.0s` deficit consistently in prose and tables without contradiction).
- **Determinism**:
  - Flag unseeded `random` / `np.random` calls inside `construct()` or updaters that alter mobject placement or timing across `-ql` vs `-qh` renders.

## 4. Render quality flags and verification discipline

Check CLI invocation and report what has or has not been rendered:

- **Preview vs production flags**:
  - Manim CE: verify fast draft check uses `-ql` (`480p15`) or `-qm` (`720p30`) with `--dry_run` / `-s` (last frame) before running `-qh` (`1080p60`) or `-qk` (`2160p60`), plus `--disable_caching` when debugging stale partial movie files.
  - ManimGL: verify `manimgl <file.py> <Scene> -w` / `--hd` / `--uhd` flags match the script's dialect.
- **No fabricated render checks**:
  - Never claim LaTeX compiled cleanly, text did not clip, or `-qh` synced cleanly with narration unless rendered output (`.mp4`/`.png` frames, frame dumps, or `manim` stdout logs) was actually observed. Mark unexecuted renders and visual frame checks as `NOT VERIFIED`.

## 5. Output contract

Deliver four sections in order:

1. **Dialect, LaTeX, and layout audit table**:
   `| Line / Symbol | Category | Observed Code | Defect & Impact | Required Fix | Verdict |`
2. **Timeline vs audio cue sheet table**:
   `| Cue # | Script Step | Start (s) | End (s) | Actual Duration (s) | Target Duration (s) | Target Cue Window (s) | Delta (s) | Verdict |`
   State both per-cue actual vs target durations AND total summed script duration vs target narration duration explicitly.
3. **Concrete script and CLI fixes**: corrected dialect-clean Python snippet (with `MathTex` scaling/bounding guards and exact `run_time`/`wait` timing) plus recommended `-ql` smoke-test and `-qh` production commands.
4. **Verification status (`NOT VERIFIED`)**: explicitly mark LaTeX compilation, rendered frame bounding-box inspection, and `-qh` audio-video sync as `NOT VERIFIED` whenever no actual Manim render logs or frames were supplied.
