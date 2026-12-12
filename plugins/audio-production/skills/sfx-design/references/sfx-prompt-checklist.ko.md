# 효과음(SFX) 세트 및 생성 프롬프트 점검표

단독 배경음악(BGM) 요청이 아니라 타이밍 기반 액션 피드백·알림·장면 효과음 세트가 필요할 때만 사용한다.

## 1. 패밀리 일관성 규격

- **길이**: UI 인터랙션 효과음은 300ms 이하, 알림음은 1.5초 이하, 앞부분 무음(head silence) 제거.
- **음색과 음정**: 하나의 악기군 또는 합성 패치로 통일하고, 성공(상승) vs 오류(하강·평탄) 방향을 일관되게 구분한다.
- **음량**: 귀가 아니라 실측 라우드니스 기준으로 세트 간 균형을 맞추며 말소리(내레이션)보다 낮게 둔다.

## 2. 4요소 생성 프롬프트 공식 (450자 이내)

`[음원(Source)] + [재질·무게(Material/Weight)] + [동작·순서(Action/Order)] + [공간·잔향(Space)]` (+ 음향 약어: `one-shot`, `impact`, `whoosh`, `ambience`, `seamless loop`)

- **단일 UI/이벤트 예 (`one-shot`)**: `"Soft felt-tip wooden tap on hollow ceramic surface, dry studio acoustics, crisp short one-shot, 0.2s"`
- **연속 시퀀스 예**: `"Thick gravel footsteps crunching twice, then heavy rusted iron gate latches shut, open outdoor courtyard"`
- **배경 앰비언스 예 (`loop`)**: `"Gentle rain pattering on canvas awning with distant muted city hum, seamless loop, 10s"`

## 3. 출처·라이선스 기록

- 파일마다 녹음·합성·라이브러리(라이선스 조건)·AI 생성(상업 이용 약관) 구분과 이벤트 ID 매핑을 남긴다.
