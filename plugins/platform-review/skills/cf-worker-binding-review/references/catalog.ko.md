---
summary: "배포 전 Cloudflare Workers의 서비스 바인딩, 시크릿 분리, 환경별 리소스 격리, 호환성 날짜, 라우트, 관측성 및 한도 설정을 종합 점검합니다."
use-when: "wrangler.toml이나 wrangler.jsonc를 검토·수정하거나 KV·D1·R2·Queue·DO 바인딩을 추가할 때, 로컬에서만 동작하는 오류를 잡을 때 사용하세요."
not-for: "Worker 내부의 비즈니스 로직 코드를 작성하는 작업에는 맞지 않습니다."
sample-prompts:
  - "wrangler.jsonc에서 스테이징 환경이 운영 D1과 R2를 공유하지 않는지 바인딩 설정을 검토해 주세요."
  - "로컬에서는 잘 도는데 배포한 Worker만 500 오류가 납니다. 시크릿과 서비스 바인딩 설정을 점검해 주세요."
---

# Cf Worker Binding Review (KO catalog metadata)
