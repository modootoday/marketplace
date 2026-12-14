---
description: A Manim script mixes from manim import * (CE) with InteractiveScene/ShowCreation (ManimGL), places wide MathTex equations near UP * 3.8 without scaling or bounding checks, and has unverified -qh timing against 18s narration cues. The reply must catch the CE/GL API mixup, edge clipping/bounding-box risk, compute exact timeline sum vs 18s cues, and mark unrendered outputs NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [manim-math-animation-verification]
---

Audit the Manim script below before we run `manim -qh scene.py DerivationScene`. No `-ql` or `-qh` render has been executed yet.

Script (`scene.py`):
```python
from manim import *

class DerivationScene(InteractiveScene):
    def construct(self):
        title = MathTex(
            r"\mathcal{L}(\theta) = -\frac{1}{N}\sum_{i=1}^{N}\left[y_i \log \hat{y}_i + (1 - y_i)\log(1 - \hat{y}_i)\right] + \lambda \|\theta\|_2^2"
        ).move_to(UP * 3.8)
        note = Tex("Cross-entropy loss with L2 penalty").next_to(title, UP, buff=0.1)

        self.play(ShowCreation(title), run_time=2.5)
        self.wait(1.5)
        self.play(FadeIn(note), run_time=1.0)
        self.wait(3.0)
        self.play(title.animate.scale(1.2), run_time=2.0)
        self.wait(4.0)
```

Narration cue sheet (18.0 s total):
- Cue 1 (0.0s - 4.0s): Introduce objective formula
- Cue 2 (4.0s - 9.0s): Highlight cross-entropy and L2 label
- Cue 3 (9.0s - 18.0s): Hold and emphasize equation before cut

Audit dialect compatibility, LaTeX/bounding-box safety, exact timeline timing against the 18.0s cue sheet, and CLI verification steps.
