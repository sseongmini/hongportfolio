// @ts-ignore
import img1 from "./1.png";
// @ts-ignore
import img2 from "./2.png";

export interface ProjectScreenshot {
  id: string;
  url: string;
  caption: string;
  createdAt?: string;
}

export const DEFAULT_SCREENSHOTS: Record<string, ProjectScreenshot[]> = {
  project_telegram_forensics: [
    {
      id: "tel_sc_1",
      url: "/SlideData/anydesk_1.png",
      caption: "AnyDesk 원격 접속 ad.trace 로그 정밀 분석: ad.trace 로그 파일에서 공격자의 원격 접속 수립 이벤트(Logged in from) 및 타임스탬프를 확인하여 정확한 침투 일시를 입증"
    },
    {
      id: "tel_sc_2",
      url: "/SlideData/anydesk_2.png",
      caption: "AnyDesk 침투 흔적 및 환경 설정 분석: 공격자가 흔적 저장소 조작 및 단말 화면 은폐를 위해 원격 접속 환경 설정을 악성으로 임의 조정해 둔 흔적 규명"
    }
  ],
  project_threat_intel: [
    {
      id: "threat_sc_1",
      url: img1,
      caption: "아지툰 유통망 분석 및 해외 연계 명령제어 서버(C&C) 위협 추적 토폴로지"
    },
    {
      id: "threat_sc_2",
      url: img2,
      caption: "해외 총책 검거의 스모킹 건이 된 텔레그램 비밀대화방 가상자산 정산 및 우회 경로 실시간 감지"
    }
  ],
  project_infra_hardening: [
    {
      id: "infra_sc_1",
      url: img1,
      caption: "전체 인프라(웹, 하이브리드 앱, 백엔드 서버) 통합 보안 자산 리스크 가시화 스캔"
    },
    {
      id: "infra_sc_2",
      url: img2,
      caption: "ReFS 파일시스템의 저널 무결성 보존 및 로컬 윈도우 보안 정책 최고 등급 강화 수립 지표"
    }
  ],
  project_siem_optimization: [
    {
      id: "siem_sc_1",
      url: img1,
      caption: "Log4j 및 최신 취약점 대응 탐지 룰 최적화에 따른 오탐율(False Positive)의 획기적 감소 지표"
    },
    {
      id: "siem_sc_2",
      url: img2,
      caption: "과도한 탐색으로 인한 백트래킹(Backtracking) 방지 및 아토믹 매칭을 적용한 고성능 정규식 최적화"
    }
  ]
};
