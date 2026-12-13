---
summary: "스크립트를 삽입하는 CDN 뒤의 라이브 페이지를 헤드리스 브라우저로 열어 CSP 위반과 요청을 수집하고, 인라인 스크립트 해시 계산과 재검증으로 꼭 필요한 정책만 남깁니다."
use-when: "Content-Security-Policy 헤더를 새로 추가·강화·디버깅하거나, 분석 비콘이나 인라인 스크립트가 CSP에 차단될 때 사용하세요."
not-for: "전반적인 보안 감사나 CORS 오류 해결에는 맞지 않습니다."
sample-prompts:
  - "CSP를 강화했더니 CDN 스크립트와 분석 비콘이 막힙니다. 라이브 페이지 위반 로그를 보고 정책을 조정해 주세요."
  - "페이지 내부 인라인 스크립트의 SHA-256 해시를 뽑아 CSP를 적용하고 의도한 차단만 남았는지 재확인해 주세요."
---

# Csp Live Verification (KO catalog metadata)
