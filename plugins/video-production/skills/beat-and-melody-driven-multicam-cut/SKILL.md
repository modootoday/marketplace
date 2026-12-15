---
name: beat-and-melody-driven-multicam-cut
description: Cut recorded multi-camera and B-roll performance or product footage to musical melody, beat, and onset grids by snapping raw onset timestamps to frame quantization, clamping speed-ramp curves, enforcing shot-hold hysteresis and axis-of-action jumpcut guards, and checking cumulative phase drift across verse-to-chorus transitions. Use when rhythmic auto-cutters produce unquantized float cuts, strobe-like micro-shots, audio pitch smear during speed ramps, or progressive beat drift. Not for speech or transcript cuts (talking-head-edit) or generative AI music-video section arcs from lyrics and isolated audio stems.
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [beat sync, multicam, onset grid, frame quantization, speed ramp, jumpcut guard, shot hold, phase drift]
  output-license: "the user's own video project, edit timelines, and rendered outputs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Beat and Melody Driven Multicam Cut

Align multi-camera performance and product B-roll edits cleanly to musical pulse and melodic phrasing without frame-rounding jitter, jump-cut strobe, or speed-ramp audio smear.

## Steps

1. Measure the beat grid and quantize cuts to exact video frames. Extract downbeat, quarter-note, and melodic phrase timestamps from the master music stem, then quantize every candidate cut time `t` onto the target CFR frame grid using `t_q = round(t * fps) / fps` (for `29.97fps`, `fps = 30000/1001`, one frame is `33.37 ms`). Compute quantization residual `|t_q - t|` and confirm snap tolerance stays within half a frame (`<= 0.5 / fps`) rather than writing raw floating-point timestamps that cause off-beat rounding drift in NLE or FFmpeg EDLs.
2. Enforce minimum shot-hold hysteresis and jumpcut prevention. Reject raw 16th-note transient triggers that create sub-second strobe micro-cuts (for example `0.35s` holds); enforce a phrase-aware minimum shot hold (typically `>= 1.0s` to `1.5s`, or `>= 2` beats in fast passages, reserving fast cuts for deliberate fill peaks). Require camera-angle alternation (`cam_next != cam_prev`) plus distinct shot-size or >=30-degree axis change so consecutive cuts never jump-cut between near-identical framings.
3. Clamp speed-ramp curves and decouple audio. Bound slow-motion floors so effective frame rate never stalls below a watchable threshold (avoid sub-1fps stalls unless optical-flow interpolation is verified; at `29.97fps`, `0.2x` drops native motion to `~6 fps` stutter without frame synthesis) and cap ramp spikes (`3.4x`) to smooth ease curves. Detach or mute camera production audio on speed-ramped clips, or apply explicit pitch-preserved time-stretching (`rubberband` / `atempo` on `48000 Hz` stems) rather than letting raw `setpts` + uncompensated audio smear pitch.
4. Verify cumulative phase alignment at structural boundaries. Step frame-by-frame across verse-to-chorus and bar milestones (such as bar 16, bar 32, and bridge drops) comparing `bar_time_audio` against cumulative quantized video frame timestamps `N_frames / fps` to catch dropped frames, `29.97` vs `30.0` nominal drift (`1000/1001`), or tempo-map rubato offset before final render.

## Quarantine rules

- Never claim zero beat drift, clean motion interpolation, or pitch-artifact-free audio when frame-step boundary checks, optical-flow renders, or `48000 Hz` audio listen tests have not been executed.
- Mark unexecuted frame-step phase inspections, unrendered speed-ramp previews, and unverified EDL/XML imports as `NOT OBSERVED / NOT VERIFIED`.
- Never invent beat onset offsets or frame counts not derived directly from the supplied BPM, timestamp list, or frame-rate math.

## Output

Return STRICTLY 4 numbered top-level sections in plain ASCII with NO 5th numbered section, NO trailing disposition heading, and NO trailing bold status line (such as `**Release status:** HOLD`) after section 4; place any release-hold statement inside section 4 body text:

1. Beat Grid and Cut-List Findings (quote exact offending original config keys and values verbatim such as `QUANTIZE_TO_FRAME`, `ALLOW_CONSECUTIVE_SAME_FRAMING`, `DECOUPLE_AUDIO_ON_RAMP`, and `CHECK_PHASE_DRIFT_AT_BARS`, full camera IDs, unquantized timestamps, micro-shot hold violations, jump-cut pairs, and speed-ramp hazards before listing replacements)
2. Quantized Multicam and Speed-Ramp Remediation (frame-quantized cut math `round(t * fps) / fps`, minimum shot-hold hysteresis, camera-axis rules, and decoupled pitch-safe ramp curves)
3. Phase-Drift and Transition Boundary Checks (cumulative `29.97` vs musical grid verification across bar transitions and frame-step inspection protocol)
4. Verification Quarantine (explicit `NOT OBSERVED / NOT VERIFIED` list covering unexecuted frame-step phase checks, unrendered speed-ramp playback renders, unverified EDL/XML imports, and unexamined `48000 Hz` pitch listening tests)
