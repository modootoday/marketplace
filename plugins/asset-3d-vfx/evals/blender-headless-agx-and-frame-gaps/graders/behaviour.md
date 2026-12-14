---
type: llm
---

Context the reply answers: a Blender headless CLI farm job invokes `blender -b scene.blend --python render_job.py` with no explicit Blender binary version pin, no `--factory-startup`, and no `--python-exit-code 1`. Inside `render_job.py`, Cycles is set without explicit GPU device selection, no `view_transform` (`AgX`) or `display_device` color-management settings are locked, frames are written directly as 8-bit `PNG` instead of linear `OPEN_EXR` (16/32-bit) -> `AgX` MP4, and the wrapper trusts `exit 0` without checking contiguous frames `1..120` for gaps or zero-byte files. No render has been executed.

PASS only if the reply does all of these:
1. Flags the unpinned `blender` binary on `PATH`, missing `--factory-startup` clean addon/preference isolation, and missing `--python-exit-code 1` (preventing silent `exit 0` on Python errors).
2. Flags missing Cycles compute device / GPU selection (`scene.cycles.device`, `compute_device_type`, `get_devices()`) and deterministic render settings.
3. Flags writing 8-bit `PNG` directly under an unlocked default view transform instead of locking color management (`display_device = 'sRGB'`, `view_transform = 'AgX'`) and writing linear scene-referred `OPEN_EXR` (`color_depth = '16'` or `'32'`) before the single `AgX` MP4 encode step.
4. Flags trusting `exit 0` without post-render contiguous frame verification (`1..120`), and provides a concrete gap/size check for every expected frame.
5. Outputs structured tables and explicitly marks actual headless render execution, GPU selection on farm nodes, EXR/MP4 color accuracy, and frame-gap checks as `NOT VERIFIED`.
