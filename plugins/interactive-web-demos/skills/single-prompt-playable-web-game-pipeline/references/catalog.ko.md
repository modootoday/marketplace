---
summary: "단일 프롬프트로 생성된 Three.js·WebGL·Canvas 2D 브라우저 게임의 고정 타임스텝 물리 누산기, 상태 머신 재시작 정리(메모리·타이머·WebAudio), 포인터락·리사이즈·오디오 언락 및 Playwright 스모크 검증을 감사합니다."
use-when: "에이전트가 생성한 플레이 가능한 웹 게임(3D 슈터, 아케이드 데모 등)의 프레임률 독립성, 재시작 누수, 브라우저 입력 복구 및 스모크 게이트를 점검할 때 사용하세요."
not-for: "데이터 시각화 바인딩 점검(interactive-3d-explorer-data-binding-check)이나 장시간 밸런싱 텔레메트리 루프에는 맞지 않습니다."
sample-prompts:
  - "단일 HTML Three.js 서바이벌 슈터에서 120Hz 속도 2배 버그, Restart 시 메시·타이머 누수, WebAudio 자동재생 차단을 점검해 줘"
  - "Canvas 2D 웹 게임의 고정 타임스텝 루프와 pointerlock/resize 복구 및 Playwright 스모크 테스트 누락 여부를 감사해 줘"
---

# Single-Prompt Playable Web Game Pipeline (KO catalog metadata)
