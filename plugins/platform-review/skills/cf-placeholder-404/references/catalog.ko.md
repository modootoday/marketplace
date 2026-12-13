---
summary: "Cloudflare 무료 플랜 존에서 기존 리다이렉트를 종료할 때 522 오류 공백 없이 루트와 www 경로에 경량 모듈 Worker를 먼저 연결해 404를 응답하고 curl로 검증합니다."
use-when: "도메인 리다이렉트를 중단하고 404를 반환해야 하거나, 존을 파킹·종료할 때, 무료 플랜에서 WAF 커스텀 응답이 거절될 때 사용하세요."
not-for: "Worker의 본격적인 애플리케이션 로직 작성이나 wrangler 바인딩 점검에는 맞지 않습니다."
sample-prompts:
  - "Cloudflare 무료 플랜 도메인의 리다이렉트를 내리고 apex와 www 모두 404가 내려오게 전환해 주세요."
  - "WAF 커스텀 404 응답이 플랜 제한으로 막히는데 Worker로 522 공백 없이 대체하는 순서를 잡아 주세요."
---

# Cf Placeholder 404 (KO catalog metadata)
