---
summary: "Godot 4.4/4.5+ 프로젝트의 project.godot 버전 및 .uid·API 불일치를 점검하고, stderr에 SCRIPT ERROR나 경고가 남은 headless exit 0 거짓 양성을 차단하며, GUT/gdUnit4 테스트와 SceneTree 스레드 안전성(call_deferred)을 감사합니다."
use-when: "Godot 4 GDScript/C#/GDExtension 코드, .uid 리소스 경고, 헤드리스 CI 로그의 exit 0 통과 여부, 워커 스레드의 SceneTree 접근을 검수할 때 사용하세요."
not-for: "게임플레이 기능 전체 구현, 에셋 제작, 미실행 GUT/gdUnit4 테스트를 통과 처리하는 용도에는 맞지 않습니다."
sample-prompts:
  - "Godot 4.5 headless 실행이 exit 0으로 끝났는데 stderr에 NavigationAgent3D SCRIPT ERROR와 .uid 경고가 찍혔고 워커 스레드가 add_child()를 호출합니다. CI 통과 가능 여부를 감사해 줘"
  - "project.godot 4.5 기준으로 GDScript API 드리프트와 gdUnit4/GUT 헤드리스 게이트 설정을 점검해 줘"
---

# Godot 4 Version Drift and Headless Test Gate (KO catalog metadata)
