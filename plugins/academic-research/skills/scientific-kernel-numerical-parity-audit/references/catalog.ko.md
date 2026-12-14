---
summary: "Python·NumPy·PyTorch에서 C++·CUDA·Triton·SIMD로 최적화한 과학 연산 커널의 dtype별 rtol/atol 정밀도 동등성, fp16 누적 손실·eps 누락, NaN/Inf/비연속 스트라이드 경계 입력, CUDA 워밍업·동기화 누락 및 미실행 벤치마크를 감사합니다."
use-when: "커스텀 Triton/CUDA 커널 속도 개선 diff에서 정밀도 누적 방식, 수치 안정성 가드, 비동기 타이밍 측정 오류 및 미측정 '완전 동등' 주장을 검수할 때 사용하세요."
not-for: "실행되지 않은 수치 스위프 결과를 통과 처리하거나 워밍업·동기화 없는 GPU 타이밍을 승인하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Triton layer-norm 커널에서 누적을 fp16으로 내리고 variance eps 가드를 뺀 채 torch.cuda.synchronize 없이 '4.2배 완전 동등'을 주장하는 diff를 감사해 줘"
  - "이 CUDA 커널의 dtype별 rtol/atol 검증 스위프와 올바른 동기화 벤치마크 하네스를 정리해 줘"
---

# 과학 커널 수치 동등성 감사 (KO catalog metadata)
