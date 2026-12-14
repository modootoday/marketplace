---
summary: "Manim 스크립트에서 Manim Community(manim)와 3b1b ManimGL(manimlib) API 혼용, LaTeX 매크로/이스케이프, 화면 경계 클리핑·라벨 겹침, 내레이션 큐시트 대비 run_time/Wait 합산, 렌더 품질 플래그(-ql/-qh/-qk)를 감사합니다."
use-when: "Manim CE 코드에 InteractiveScene·ShowCreation이 섞여 있거나 긴 MathTex 수식이 화면 밖으로 잘리고, -qh 렌더 타이밍과 오디오 큐시트가 맞지 않을 때 사용하세요."
not-for: "스토리보드 창작, AI 영상 생성, 실제 렌더링된 프레임이나 실행 로그 없이 영상 통과를 단정하는 작업에는 맞지 않습니다."
sample-prompts:
  - "from manim import * 환경에서 InteractiveScene과 ShowCreation을 섞어 쓰고 UP * 3.8 근처의 긴 MathTex가 잘리며 18초 내레이션 큐와 시간이 맞는지 감사해 줘"
  - "Manim Community 스크립트의 LaTeX 템플릿 오류, 바운딩박스 겹침, -ql 프리뷰와 -qh 최종 렌더 플래그 정합성을 검증해 줘"
---

# Manim Math Animation Verification (KO catalog metadata)
