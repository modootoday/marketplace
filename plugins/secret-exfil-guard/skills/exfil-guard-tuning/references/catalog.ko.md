---
summary: "시크릿 유출 차단 가드가 명령을 거부했을 때 비밀값을 출력하지 않고 존재 여부·키 이름만 안내하며, secret-exfil-guard.json에 프로젝트 경로와 CLI를 추가한 뒤 허용·차단 사례를 검증합니다."
use-when: ".env·인증 파일·환경변수를 읽거나 전송하려다 차단됐을 때, 시크릿 조회 요청에 안전하게 답하거나 가드 설정에 경로와 CLI를 추가할 때 사용하세요."
not-for: "이미 유출된 시크릿을 폐기·재발급하거나 전반적인 보안 감사를 수행하는 작업에는 맞지 않습니다."
sample-prompts:
  - ".env를 읽으려다 exfil guard에 막혔는데, 키 목록만 확인하고 가드 설정에 새 CLI를 추가해 줘."
  - "인증 파일 경로를 secret-exfil-guard.json에 등록하고 허용·차단 테스트 결과까지 보여줘."
---

# Exfil Guard Tuning (KO catalog metadata)
