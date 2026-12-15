---
name: ffmpeg-mastering-and-multiformat-assembly
description: Assemble multi-engine clips (Blender, Remotion, Manim, screen captures) and TTS, BGM, and SFX stems via deterministic FFmpeg filtergraphs with CFR normalization, 2-pass LUFS loudness, sidechain ducking, subtitle timing bounds, yuv420p plus faststart, and 16:9 plus 9:16 safe-crop exports. Use when merging heterogeneous video sources into delivery masters that suffer from VFR drift, mismatched SAR or timebases, unlevelled audio, or clipped vertical crops. Not for single-clip codec or frame-level prompt regeneration QC (generated-video-clip-spec-check).
metadata:
  tier: open
  level: L3
  domain: video-production
  install: optional
  keywords: [ffmpeg, filtergraph, cfr normalization, concat, loudnorm, sidechaincompress, yuv420p, faststart, 9x16 safe crop]
  output-license: "the user's own video project, edit timelines, and rendered outputs; the skill adds no third-party content"
  verified-runtimes: [codex-cli]
---

# FFmpeg Mastering and Multiformat Assembly

Assemble heterogeneous renders and audio stems into reproducible 16:9 and 9:16 delivery masters without frame-rate drift, loudness clipping, or clipped vertical captions.

## Steps

1. Normalize every video input before concatenation. Probe stream metadata (`r_frame_rate`, `avg_frame_rate`, `time_base`, `sample_aspect_ratio`, `pix_fmt`) and reject raw `concat` demuxer lists when sources mix image sequences, VFR captures, or differing SAR/timebases. Convert each input inside a `filter_complex` graph using explicit `fps`, `settb=AVTB`, `scale`, `setsar=1`, and `format=yuv420p` before `concat=n=...:v=1:a=0`, or transcode VFR clips to CFR first with `-fps_mode cfr`.
2. Build deterministic audio mixing and ducking. Measure dialogue/TTS and music stems separately, apply 2-pass EBU R128 `loudnorm` targeting `-14 LUFS` (web/social) or `-16 LUFS` (podcast/broadcast) with true-peak ceiling `-1.0 dBTP` to `-1.5 dBTP` (`print_format=json` pass 1 feeding `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh`, `offset` into pass 2), and route TTS/dialogue as the key into `sidechaincompress` to duck BGM below speech instead of summing raw `-6 LUFS` music over `-18 LUFS` narration.
3. Validate subtitle mux/burn timing, filter routing, and encoding flags. Clamp SRT/ASS cue timestamps within normalized CFR clip duration, keep subtitle burning (`subtitles=...`) inside the `-filter_complex` video chain rather than combining `-filter_complex` and `-vf` in the same command (which triggers simple-vs-complex filtergraph conflicts or burns before scaling/concat), preserve `yuv420p` pixel format (`-pix_fmt yuv420p`) and `-movflags +faststart`, and keep `-ar 48000` uniform across audio streams.
4. Generate dual-aspect masters with safe-zone crops. Export the 16:9 master first, then derive the 9:16 (`1080x1920`) export using explicit subject/UI-aware crop coordinates (`crop=w:h:x:y` or split-panel layout) rather than a blind center crop that slices sidebar captions, HUD panels, or lower-thirds.

## Quarantine rules

- Never claim target `-14 LUFS` or `-16 LUFS` compliance, true-peak headroom, or zero A/V drift when pass-1 `loudnorm` JSON measurements, `ffprobe` stream dumps, or actual FFmpeg render logs are absent.
- Mark any unexecuted filtergraph, unmeasured audio loudness pass, unverified subtitle timing check, and unrendered 16:9 or 9:16 output as `NOT OBSERVED / NOT VERIFIED`.
- Never fabricate `measured_I`, `measured_TP`, `measured_LRA`, `measured_thresh`, or `offset` values for 2-pass `loudnorm`; state that pass 1 must run first.

## Output

Return STRICTLY 4 numbered top-level sections in plain ASCII with NO 5th numbered section and NO trailing disposition heading:

1. Input and Filtergraph Findings (quote exact input file paths, stream metadata, raw flags, simple-vs-complex filter conflicts such as `-filter_complex` mixed with `-vf`, VFR/timebase/SAR hazards, audio ducking gaps, and crop-loss risks before presenting fixes)
2. Normalized FFmpeg Remediation (corrected CFR normalization, `filter_complex` concat, 2-pass `loudnorm` + `sidechaincompress` ducking, `yuv420p` + `+faststart`, and 16:9 / 9:16 safe-crop commands)
3. Subtitle Bounds and Dual-Aspect Safe Checks (cue timing verification bounds, pixel/audio format checklist, and 9:16 crop geometry rules)
4. Verification Quarantine (explicit `NOT OBSERVED / NOT VERIFIED` inventory for every unexecuted render, missing `ffprobe` readout, and missing EBU R128 pass-1/pass-2 log, plus exact probes required)
