---
name: video-podcast-multicam-diarization-cut
description: Automate multi-camera AI video podcast switching and highlight extraction with VFR-to-CFR transcoding (-fps_mode cfr) before diarization and ASR alignment, lapel-mic bleed gating with roughly 300ms reaction hysteresis and 1.5s-plus minimum shot hold, crosstalk wide-shot fallback, conservative pause floor (>=700ms) preserving comedic and dramatic breaths, speaker-centered 9:16 vertical crops, and strict media-duration bounds validation on LLM chapter timestamps. Use when podcast switchers drift on iPhone VFR cams, ping-pong on lapel bleed or laughter, strip natural pauses, or emit out-of-bounds chapters. Not for musical beat or melody multicam cutting (beat-and-melody-driven-multicam-cut).
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [video podcast, multicam diarization, vfr to cfr, lapel bleed, reaction hysteresis, crosstalk fallback, pause floor, chapter bounds]
  output-license: "the user's own video project, edit timelines, and rendered outputs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# Video Podcast Multicam Diarization Cut

Automate multi-camera podcast camera switching, pause cleanup, vertical clips, and chapter highlights without VFR lip-sync drift, ping-pong bleed cuts, robotic pacing, or hallucinated timestamps.

## Steps

1. Transcode VFR camera angles to strict CFR before diarization and ASR sync. Probe every camera stream (`r_frame_rate` vs `avg_frame_rate`); convert any variable-frame-rate phone or screen feed to matching constant frame rate (`ffmpeg -i input.mov -fps_mode cfr -r <target_fps>`) and uniform `48000 Hz` PCM audio prior to running speaker diarization, forced alignment, or multicam sync, preventing progressive audio lag in long episodes (such as 25+ minutes into a 75-minute shoot).
2. Gate lapel-mic bleed and enforce switching hysteresis plus crosstalk wide fallback. Apply differential energy/crosstalk ratios or sidechain bleed gating across host and guest mics so quiet bleed does not trigger camera flips, enforce `~300ms` (`250ms` to `350ms`) reaction hysteresis before switching, maintain a `>= 1.5s` minimum shot hold, and route overlapping speech or simultaneous laughter (`crosstalk`) to the multi-cam wide shot instead of ping-ponging between close-up cameras.
3. Preserve natural breathing room and validate LLM highlight bounds. Set the dead-air pause-trimming floor conservatively at `>= 700ms` (never stripping short `>= 180ms` breaths or beat pauses) so comedic timing and conversational cadence survive. Validate every LLM-generated chapter and highlight interval `[start_sec, end_sec]` against exact probed media duration (`0 <= start_sec < end_sec <= duration_sec`), rejecting or clamping timestamps that exceed runtime.
4. Derive speaker-centered 9:16 social clips cleanly. For vertical (`1080x1920`) highlight exports, track active-speaker face bounding boxes per camera angle (with split-stack framing during wide crosstalk segments) rather than applying a static center crop that cuts off off-center seated guests.

## Quarantine rules

- Never claim zero late-episode lip-sync drift, clean bleed rejection, or valid chapter ranges when VFR-to-CFR transcodes, `ffprobe` duration checks, diarization confusion audits, or live FFmpeg passes have not been executed.
- Mark unexecuted CFR transcodes, unverified bleed/crosstalk switch logs, and unrendered 16:9 or 9:16 FFmpeg passes as `NOT OBSERVED / NOT VERIFIED`.
- Never accept LLM chapter/highlight timestamps as valid without checking them against probed actual media duration.

## Output

Return STRICTLY 4 numbered top-level sections (`1.` through `4.`) in plain ASCII with NO 5th numbered section, NO trailing disposition heading, and NO trailing bold verdict line or concluding status block (such as `Release decision - BLOCKED`) at the end of section 4 (end section 4 immediately after the last quarantine row):

1. Diarization, Bleed, and Bounds Findings (VFR drift risks, hysteresis/hold ping-pong defects, robotic pause threshold, and out-of-bounds chapter timestamps with exact figures)
2. CFR Normalization and Multicam Switching Rules (`-fps_mode cfr` preprocessing, lapel bleed gate, `~300ms` hysteresis, `>=1.5s` hold, wide crosstalk fallback, and `>=700ms` pause floor)
3. Duration Bounds and 9:16 Speaker Framing Checks (clamping highlight intervals within probed media duration and speaker-centered vertical crop / split-stack logic)
4. Verification Quarantine (explicit `NOT OBSERVED / NOT VERIFIED` inventory of unexecuted `-fps_mode cfr` transcodes, missing `ffprobe` duration logs, unverified bleed-gate runs, and unrendered FFmpeg passes)
