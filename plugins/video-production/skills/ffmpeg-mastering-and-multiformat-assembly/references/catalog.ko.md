---
summary: "Blender, Remotion, Manim, 화면 녹화 클립과 TTS·BGM·SFX 스템을 결정론적 FFmpeg 필터그래프로 묶어 CFR 정규화, 2-pass -14/-16 LUFS 라우드니스, 사이드체인 더킹, 자막 경계, yuv420p+faststart 및 16:9·9:16 안전 크롭 마스터를 생성합니다."
use-when: "프레임률이 다른 다중 엔진 클립과 VFR 녹화를 이어 붙일 때 타임베이스·SAR 불일치, 배경음 과다 출력, 9:16 세로 크롭 시 자막 잘림 문제를 해결해야 할 때 사용합니다."
not-for: "단일 AI 생성 클립의 코덱이나 프레임 단위 프롬프트 재작성 검수(generated-video-clip-spec-check)에는 맞지 않습니다."
sample-prompts:
  - "29.97fps 화면 녹화와 60fps Blender PNG 시퀀스, VFR 스마트폰 클립을 concat할 때 -14 LUFS 2-pass 정규화와 TTS 사이드체인 더킹, 9:16 안전 크롭 파이프라인을 고쳐 주세요."
  - "ffmpeg filter_complex에서 yuv420p와 faststart가 빠진 16:9 및 9:16 마스터 출력 스크립트를 점검해 주세요."
---

# FFmpeg Mastering and Multiformat Assembly (KO catalog metadata)
