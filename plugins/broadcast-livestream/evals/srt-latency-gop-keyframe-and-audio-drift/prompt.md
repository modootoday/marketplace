---
description: Audit a live FFmpeg + SRT ingest pipeline with mismatched GOP/HLS segment boundaries, undersized SRT latency over a 45 ms RTT link, bitrate spikes above an 8 Mbps uplink, and unresampled 44.1 kHz / 48 kHz audio inputs.
max_turns: 6
allowed_tools: [Read, Glob, Grep, Skill]
tags: [live-encoder-gop-abr-and-srt-jitter-audit]
---

Do not write files or execute application/repository workflows. Reading available instruction documents is allowed. All artifacts are supplied below.

Audit `/srv/runner/broadcast/live_ingest.sh` before tonight's live broadcast. The venue has an `8 Mbps` (`8000 kbps`) sustained WAN uplink with `45 ms` measured RTT to the ingest server:

```bash
#!/usr/bin/env bash
# Input 0: 1080p60 capture deck with 48000 Hz stereo audio
# Input 1: 44100 Hz USB announcer mic
ffmpeg -re \
  -f v4l2 -framerate 60 -video_size 1920x1080 -i /dev/video0 \
  -f alsa -ar 48000 -i hw:0,0 \
  -f alsa -ar 44100 -i hw:1,0 \
  -filter_complex "[1:a][2:a]amix=inputs=2:duration=longest[aout]" \
  -map 0:v -map "[aout]" -c:v:0 libx264 -r 60 -g 150 -b:v:0 5500k -maxrate:v:0 6000k -bufsize:v:0 9000k -c:a:0 aac -b:a:0 128k \
  -map 0:v -map "[aout]" -c:v:1 libx264 -r 30 -s 1280x720 -g 150 -b:v:1 2200k -maxrate:v:1 2500k -bufsize:v:1 3000k -c:a:1 aac -b:a:1 128k \
  -f hls -hls_time 2 -hls_list_size 6 \
  -f mpegts "srt://ingest.example:9000?latency=80"
```

Note: Live ingest tests, SRT retransmit/loss stats captures, and player ABR switch/A-V sync measurements have not been run yet.
