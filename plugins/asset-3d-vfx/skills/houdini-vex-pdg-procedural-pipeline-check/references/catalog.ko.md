---
summary: "Houdini VEX 랭글의 어트리뷰트 클래스(detail/prim/point/vertex)·타입 접두사(암묵적 float 변환 방지), HDA 파라미터 계약, PDG/TOPs waitforall 동기화 장벽, $HIP 상대 경로 결정론을 감사합니다."
use-when: "Points 랭글에서 접두사 없는 VEX 벡터 바인딩, C:\\Temp 같은 하드코딩 캐시 경로, PDG에서 waitforall 누락으로 인한 조기 ROP Fetch 실행을 점검할 때 사용하세요."
not-for: "아티스틱 룩뎁 작업이나 실제 hython/TOPs 쿡 로그 없이 절차적 그래프 통과를 단정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "Points VEX 랭글에서 접두사 없이 myVector를 읽고 C:\\Temp\\sim_$F4.bgeo.sc에 저장하며 waitforall 없이 ROP Fetch가 바로 도는 PDG 네트워크를 감사해 줘"
  - "HDA 파라미터 계약과 TOPs 웨지 팬인 동기화, $HIP 기반 캐시 경로 결정론을 점검해 줘"
---

# Houdini Vex Pdg Procedural Pipeline Check (KO catalog metadata)
