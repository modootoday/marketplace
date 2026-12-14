---
description: A Blender headless CLI farm script runs without --factory-startup or an explicit Blender version pin, writes 8-bit PNG directly under the default view transform instead of linear OpenEXR -> AgX MP4, and skips contiguous frame-gap verification after exit 0. The reply must catch all pipeline, color-management, and frame-verification gaps and mark unexecuted renders NOT VERIFIED.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [blender-headless-batch-render-pipeline]
---

Debug our Blender headless CLI render-farm script below. We have not run an actual farm render or EXR-to-MP4 encode test yet.

Current wrapper and Python script:
```bash
blender -b scene.blend --python render_job.py
```

```python
import bpy

scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.frame_start = 1
scene.frame_end = 120
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_depth = '8'
scene.render.filepath = "//out/frame_####"
bpy.ops.render.render(animation=True)
```

Our downstream pipeline expects a linear EXR master sequence followed by an AgX-graded MP4 delivery, and the shell wrapper currently marks the task succeeded as soon as `blender` exits `0`. Audit all determinism, device, color-management, and frame-integrity defects, give concrete fixes, and report what remains unverified.
