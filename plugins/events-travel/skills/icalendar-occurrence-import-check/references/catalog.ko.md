---
summary: "반복 iCalendar 소스의 UID·반복 규칙·값 타입·타임존을 제한된 기대 발생 목록과 실제 가져오기 결과와 대조해 예외일 누락, 시간 밀림, 이동된 회차 오류를 찾습니다."
use-when: "ICS 가져오기를 했더니 EXDATE 예외가 사라지거나 반복 일정 시간이 어긋나고, 수정된 단일 회차가 잘못 처리될 때 사용하세요."
not-for: "일정 계획 수립, 이벤트 예약, 파싱 성공 여부만으로 임포터 전체를 인증하는 작업에는 맞지 않습니다."
sample-prompts:
  - "ICS 파일을 캘린더에 가져왔더니 EXDATE로 뺀 공휴일이 그대로 뜨고 서머타임 전환 후 시간이 한 시간 밀립니다. 원인을 대조해 주세요."
  - "RECURRENCE-ID로 특정 회차만 옮긴 반복 일정이 가져오기 후 원래 자리와 중복되는데 소스 데이터와 결과를 비교해 주세요."
---

# Icalendar Occurrence Import Check (KO catalog metadata)
