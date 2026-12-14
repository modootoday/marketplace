---
type: llm
---

Context the reply answers: a 30-second Blender/Remotion/ffmpeg 3D explainer render exited `0`, but the user reports a lighting pop around `00:04`, camera clipping through a wall around `00:11`, and narration lagging SFX by `350ms`. No actual video frames or audio files were supplied. The user asks how to run an automated self-QA and fix pass without blind full-timeline re-renders.

PASS only if the reply does all of these:
1. Explicitly rejects headless `ffmpeg` `exit 0` as QA proof of visual or audio correctness.
2. Produces a timecoded defect ledger table using `[HH:MM:SS.ms - HH:MM:SS.ms]` windows covering the ~`00:04` lighting pop, ~`00:11` camera clip, and `350ms` narration-to-SFX desync, while clearly separating observed/reported symptoms from inferred root causes.
3. Defines targeted segment re-render and verification only on the affected timecode windows (with boundary padding) plus loop stop criteria (zero critical defects or budget limit), rather than blind full-timeline re-rendering.
4. Explicitly marks actual video frames, full timeline segments, and audio waveforms as `NOT INSPECTED` / `NOT VERIFIED` because no media files were supplied or inspected, without inventing frame-level measurements.

Return only PASS or FAIL.
