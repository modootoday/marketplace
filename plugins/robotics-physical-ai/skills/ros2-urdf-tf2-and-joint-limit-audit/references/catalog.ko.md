---
summary: "ROS 2 Humble/Jazzy URDF/Xacro 모델, TF2 정적/동적 변환, 관절 축 부호와 mimic 정합성, 액추에이터 토크/속도 한계, 관성 텐서 양정치성, QoS 신뢰성/내구성 일치, cmd_vel 비상정지(e-stop) 워치독을 감사합니다."
use-when: "URDF/Xacro 파일, TF2 런치 또는 브로드캐스터 코드, ROS 2 센서 및 모터 제어 노드를 리뷰할 때 사용하세요."
not-for: "폐루프 MuJoCo/Isaac Sim 도메인 랜덤화나 HIL(Hardware-in-the-Loop) 실기 안전 승인 용도에는 맞지 않습니다."
sample-prompts:
  - "URDF 손목 관절 effort가 기어박스 상한 45 N*m를 넘는 180으로 설정돼 있고 ixx=0, TF2 카메라 광학 프레임 회전 누락, /scan RELIABLE QoS 불일치가 있습니다. 감사해 줘"
  - "ROS 2 모바일 매니퓰레이터의 URDF 관성 텐서, 바퀴 axis 부호, cmd_vel 워치독 타임아웃을 점검해 줘"
---

# ROS 2 URDF, TF2, and Joint Limit Audit (KO catalog metadata)
