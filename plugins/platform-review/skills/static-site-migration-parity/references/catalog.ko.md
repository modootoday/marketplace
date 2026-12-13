---
summary: "공개 정적 사이트의 라이브 스냅샷을 경로별로 저장하고 모든 URL 형태를 실제 파일로 빌드해 로컬 컨테이너의 상태 코드·MIME·바이트·렌더러 동등성까지 검증한 뒤 DNS를 전환합니다."
use-when: "정적 사이트·문서·블로그를 새 호스트나 서버, 정적 생성기로 이전하거나 Markdown 렌더러를 교체할 때 사용하세요."
not-for: "사이트 디자인을 개편하거나 백지에서 새 사이트를 구축하는 작업에는 맞지 않습니다."
sample-prompts:
  - "기술 블로그를 새 정적 호스팅으로 옮기는데 기존 URL과 trailing slash가 하나도 안 깨지게 이전 검증해 주세요."
  - "Markdown 렌더러를 바꾸면서 기존 HTML 출력과 HTTP 상태 코드가 동일한지 컨테이너로 대조해 주세요."
---

# Static Site Migration Parity (KO catalog metadata)
