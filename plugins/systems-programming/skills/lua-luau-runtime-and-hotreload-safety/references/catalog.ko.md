---
summary: "Lua 5.1/5.4/LuaJIT 및 Luau의 1-기반 인덱싱, 희소 테이블 #t 길이 오류, C-API 스택 규율·GC 고정, 핫리로드 전역·업밸류 오염, Luau --!strict 메타테이블 함정을 점검합니다."
use-when: "임베디드 Lua/Luau 스크립트, C 호스트 바인딩, 핫리로드 수명주기의 런타임 안전성을 감사할 때 사용하세요."
not-for: "제공되지 않은 런타임 벤치마크 수치나 테스트 실행 결과를 임의로 작성하는 용도에는 맞지 않습니다."
sample-prompts:
  - "t[2] = nil 후 #t 사용, lua_checkstack/lua_pop 없는 C-API 루프, 핫리로드 _G 변이 코드를 감사해 줘"
  - "Luau --!strict 모듈의 동적 메타테이블 함정과 C-API 스택 불균형 수정안을 표로 정리해 줘"
---

# Lua Luau Runtime And Hotreload Safety (KO catalog metadata)
