---
summary: "C++17/20/23 코드의 RAII 수명, UAF·반복자 무효화·엄격한 별칭·부호 있는 오버플로 UB, ABI/extern \"C\" 경계, CMake 가시성 및 새니타이저 게이트를 점검합니다."
use-when: "C++ 헤더, 플러그인 ABI 경계, 컨테이너 변경 코드의 안전성과 ASan/UBSan/TSan 검증 게이트를 감사할 때 사용하세요."
not-for: "실행되지 않은 새니타이저나 빌드 결과를 임의로 성공 처리하거나 생성하는 용도에는 맞지 않습니다."
sample-prompts:
  - "extern \"C\" 플러그인 경계에 std::string이 노출된 C++20 API의 수명·UB·ABI 결함을 표로 감사해 줘"
  - "std::vector 재할당 참조 무효화와 string_view 댕글링 결함을 찾고 CMake ASan/UBSan 게이트 명령을 제시해 줘"
---

# Cpp Lifetime Ub And Abi Audit (KO catalog metadata)
