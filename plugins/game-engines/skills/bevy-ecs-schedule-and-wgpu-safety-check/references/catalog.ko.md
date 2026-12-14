---
summary: "Rust Bevy 0.15/0.16+ 크레이트를 Cargo.lock 버전에 고정해 감사하고, Without<> 누락으로 인한 ECS Query B0001 패닉, Transform 전파 및 Result 시스템 오류, wgpu 버퍼 16/256바이트 정렬과 COPY_DST 패닉을 점검합니다."
use-when: "Bevy ECS 시스템의 Query 충돌(B0001), 스케줄 순서, Cargo.lock 버전 드리프트, wgpu 버퍼/텍스처 복사 정렬 및 usage 누락을 검수할 때 사용하세요."
not-for: "게임 콘텐츠 설계나 cargo test/clippy를 실행하지 않고 통과 처리하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Bevy 0.16 시스템에 Without<> 없는 두 개의 &mut Transform Query가 있고, wgpu 버퍼 복사에 COPY_DST와 256바이트 bytes_per_row 정렬이 빠졌습니다. 감사해 줘"
  - "Cargo.lock 기준으로 Bevy Query 충돌과 wgpu COPY_BYTES_PER_ROW_ALIGNMENT 검증 항목을 정리해 줘"
---

# Bevy ECS Schedule and wgpu Safety Check (KO catalog metadata)
