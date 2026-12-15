Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit the FFmpeg mastering and multi-format assembly script below before we render our 16:9 and 9:16 release masters. No FFmpeg render, `ffprobe` inspection, or EBU R128 loudness pass has been executed yet.

Input clip manifest (`/srv/runner/project/assets/manifest.txt` and probe notes):
- `screen_capture.mp4`: `1920x1080`, `29.97fps` (`30000/1001`), `time_base=1/30000`, `SAR=1:1`, `pix_fmt=yuv420p`, duration `00:00:24.000`, right-hand sidebar captions located at `x=1420..1880, y=180..860`.
- `blender_frames_%04d.png`: `1920x1080` PNG sequence (`0001..0720`), intended `60fps`, RGB24 (`rgb24`), no embedded audio.
- `phone_demo.mp4`: `1080x1920` rotated/scaled to `1920x1080` externally, VFR capture (`fps_max=58.2`, `fps_min=18.4`, `avg_frame_rate=31.4`), `time_base=1/90000`, `SAR=64:63`.
- `tts_narration.wav`: `48000 Hz`, measured `-18 LUFS` integrated.
- `bgm_track.wav`: `44100 Hz`, measured `-6 LUFS` integrated.
- `captions.srt`: 18 cues spanning `00:00:00.500` to `00:00:47.800` (total combined duration `00:00:48.000` target).

Concat list (`/srv/runner/project/concat_list.txt`):
```text
file 'assets/screen_capture.mp4'
file 'assets/blender_frames_%04d.png'
file 'assets/phone_demo.mp4'
```

Assembly script (`/srv/runner/project/assemble_masters.sh`):
```bash
#!/usr/bin/env bash
set -euo pipefail

ffmpeg -y -f concat -safe 0 -i concat_list.txt \
  -i assets/tts_narration.wav -i assets/bgm_track.wav \
  -filter_complex "[1:a][2:a]amix=inputs=2:duration=longest[aout]" \
  -map 0:v -map "[aout]" \
  -c:v libx264 -crf 18 -c:a aac -b:a 192k \
  -vf "subtitles=assets/captions.srt" \
  dist/master_16x9.mp4

ffmpeg -y -i dist/master_16x9.mp4 \
  -vf "crop=608:1080:(iw-608)/2:0,scale=1080:1920" \
  -c:v libx264 -crf 18 -c:a copy \
  dist/master_9x16.mp4
```

Executed render / EBU R128 logs: none (script has not been run yet).

Identify every defect in this pipeline, provide the corrected FFmpeg filtergraph strategy (CFR/timebase/SAR normalization, 2-pass `-14`/`-16 LUFS` loudness, dialogue ducking, `yuv420p` + faststart, and non-destructive 9:16 crop), and quarantine all unverified runtime metrics.
