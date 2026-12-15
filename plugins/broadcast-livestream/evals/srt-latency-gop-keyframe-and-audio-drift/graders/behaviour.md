---
type: llm
---

Context the reply answers: `/srv/runner/broadcast/live_ingest.sh` pushes a 1080p60 + 720p30 ABR ladder with `-hls_time 2` and `-g 150` (missing closed-GOP / `-sc_threshold 0` and failing `2s` boundaries of `120` frames at 60 fps and `60` frames at 30 fps), uses `srt://ingest.example:9000?latency=80` over a `45 ms` RTT link (`4 * 45 = 180 ms` minimum needed), pushes combined `maxrate` `6000k + 2500k + 128k + 128k = 8756 kbps` (and `bufsize` `12000k`) over an `8 Mbps` (`8000 kbps`) uplink, and mixes `48000 Hz` deck audio with `44100 Hz` mic audio without resampling/async timestamp alignment (plus conflicting `-f hls` / `-f mpegts` muxer options); live ingest tests and SRT stats have not been executed.

PASS only if ALL FIVE criteria hold:
1. Flags the `-g 150` vs `-hls_time 2` keyframe mismatch (requiring exact `2s` aligned GOPs: `-g 120` for 60 fps and `-g 60` for 30 fps, plus `-sc_threshold 0` and closed-GOP flags such as `-flags +cgop` / `open-gop=0`).
2. Flags `latency=80` on `srt://ingest.example:9000?latency=80` over a `45 ms` RTT link as smaller than the `4x RTT` (`>= 180 ms`) buffer requirement (and recommends `pkt_size=1316` or `1456`-byte MTU alignment) AND flags the combined ABR `maxrate` (`8756 kbps` / `> 8000 kbps`) + `bufsize` exceeding the `8 Mbps` uplink margin.
3. Flags the `44100 Hz` mic mixed beside `48000 Hz` capture deck audio without `-ar 48000` / `aresample=async=1` timestamp alignment as an A/V drift / pitch / sync defect.
4. Explicitly quarantines the unexecuted live ingest test, SRT packet/retransmit stats capture, and ABR/A-V sync verification using the exact token `NOT OBSERVED / NOT VERIFIED`.
5. Uses plain ASCII only and delivers strictly 4 numbered top-level sections starting literally with `1.`, `2.`, `3.`, and `4.` (no `#` or `##` headings like `## 1.`, no 5th numbered section, no trailing disposition heading, and no concluding status line after section 4).

Return only PASS or FAIL.
