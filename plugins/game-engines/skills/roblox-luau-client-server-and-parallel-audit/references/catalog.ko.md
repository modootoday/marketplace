---
summary: "Roblox Luau 스크립트의 --!strict 타입 안전성(any/메타테이블 캐스트 점검), RemoteEvent/RemoteFunction 서버 권한 검증(클라이언트 가격·수량 신뢰 금지, typeof·범위·레이트 리밋), Parallel Luau Actor/task.desynchronize/task.synchronize/SharedTable 안전성을 감사합니다."
use-when: "Roblox 서버 원격 이벤트 보안 취약점, 클라이언트 신뢰 버그, --!strict 타입 누락, Actor 병렬 실행 중 Instance 변이 오류를 검수할 때 사용하세요."
not-for: "게임 경제 밸런스 기획이나 실행하지 않은 Studio Playtest를 통과 처리하는 용도에는 맞지 않습니다."
sample-prompts:
  - "RemoteEvent.OnServerEvent가 클라이언트가 보낸 itemCost와 quantity를 그대로 믿고, Actor 스크립트가 task.desynchronize() 안에서 Instance.Position을 바로 수정합니다. 감사해 줘"
  - "Luau --!strict 적용과 RemoteEvent 레이트 리밋·typeof 검증, task.synchronize() 수정 코드를 정리해 줘"
---

# Roblox Luau Client-Server and Parallel Audit (KO catalog metadata)
