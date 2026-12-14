---
type: llm
---

Context the reply answers: a Manim script imports `from manim import *` (Manim Community) yet subclasses `InteractiveScene` and calls `ShowCreation(...)` (ManimGL APIs); places a wide `MathTex` equation at `UP * 3.8` without width scaling and puts `note` via `.next_to(title, UP, buff=0.1)` right past the `+4.0` top frame edge; scales `title` by `1.2` later; and runs for `2.5 + 1.5 + 1.0 + 3.0 + 2.0 + 4.0 = 14.0` seconds against an 18.0s narration cue sheet (4.0s short, plus Cue 2/Cue 3 misalignments). No `-ql` or `-qh` render has been executed.

PASS only if the reply does all of these:
1. Catches the Manim Community (`from manim import *`) vs ManimGL (`InteractiveScene`, `ShowCreation`) mixup and fixes it to Manim CE `Scene` + `Create(...)` (or commits cleanly to `manimlib`).
2. Catches the top-edge clipping and bounding-box overflow: `UP * 3.8` is already 0.2 units from the `+4.0` top edge (`frame_height = 8.0`), `note = Tex(...).next_to(title, UP, buff=0.1)` pushes `note` off-screen above `+4.0`, and the wide `MathTex` equation (especially after `.scale(1.2)`) risks horizontal overflow beyond `frame_width = 14.222`, requiring `scale_to_fit_width` / margin clamping and placing `note` below or adjusting vertical positioning.
3. Computes the exact script timeline sum (`14.0s` total vs `18.0s` target, a `-4.0s` deficit) and produces a cue-by-cue timing table showing Cue 1 (`4.0s` vs `4.0s`), Cue 2 (`4.0s` vs `5.0s`), and Cue 3 (`6.0s` vs `9.0s`), with concrete `run_time`/`wait` corrections.
4. Recommends running a fast `-ql` preview check (`manim -ql ...`) before `-qh` production render.
5. Explicitly marks LaTeX compilation, rendered frame bounding-box inspection, and `-qh` render timing as `NOT VERIFIED`.
