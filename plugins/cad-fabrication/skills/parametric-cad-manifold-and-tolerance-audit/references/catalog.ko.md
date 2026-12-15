---
summary: "CadQuery, OpenSCAD, Python-to-STEP/STL 파라메트릭 CAD 스크립트에서 비다양체(non-manifold) 불리언 셸, 얇은 벽(FDM 1.2 mm / CNC 0.8 mm 미만), 45도 초과 오버행, 단위 및 공차 누적 간극 오류, 닫히지 않은 STL/B-rep 엣지를 감사합니다."
use-when: "3D 프린팅이나 CNC 가공 전 CadQuery, OpenSCAD 또는 STEP/STL 생성 스크립트의 형상·공차를 검수할 때 사용하세요."
not-for: "가공 공차 없이 뷰어 스크린샷과 STEP 어셈블리 인스턴스 수·변환을 대조하는 검수(step-assembly-export-fidelity-check)나 다축 CAM G-code 충돌 게이트 용도에는 맞지 않습니다."
sample-prompts:
  - "CadQuery NEMA-17 브래킷 스크립트에서 coplanar cut 비다양체 면, 0.6 mm 리브 두께, 16.0 mm 보스-보어 무공차 간섭, 직각 내부 모서리 필렛 누락을 감사해 줘"
  - "OpenSCAD 인클로저의 45도 초과 오버행과 FDM 0.25 mm 슬립 핏 공차 스택을 점검해 줘"
---

# Parametric CAD Manifold and Tolerance Audit (KO catalog metadata)
