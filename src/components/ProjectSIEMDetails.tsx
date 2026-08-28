import React, { useState, useEffect } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2,
  Terminal,
  Activity,
  Network,
  Cpu
} from "lucide-react";

interface SlideData {
  id: string;
  title: string;
  description: string;
  caption: string;
  badge: string;
  icon: React.ReactNode;
  renderSvg: () => React.ReactNode;
}

// Sub-component: IncidentResponseDiagram
function IncidentResponseDiagram() {
  return (
    <div className="w-full bg-slate-50 rounded-xl p-4 sm:p-6 border border-gray-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-gray-150 pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping" />
          <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider font-mono">
            Incident Response Process Workflow
          </h5>
        </div>
        <span className="text-[10px] font-mono text-gray-400 bg-white border border-gray-150 px-2 py-0.5 rounded">
          SIEM & EDR Sync Playbook
        </span>
      </div>

      {/* Responsive Graphic wrapper */}
      <div className="relative w-full overflow-x-auto select-none no-scrollbar">
        <div className="min-w-[640px] px-2 py-3">
          <svg
            viewBox="0 0 800 180"
            className="w-full h-auto text-gray-800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Definitions for arrow markers */}
            <defs>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#EA580C" />
              </marker>
              <linearGradient id="grad-siem" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7ED" />
                <stop offset="100%" stopColor="#FFEDD5" />
              </linearGradient>
              <linearGradient id="grad-edr" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF7ED" />
                <stop offset="100%" stopColor="#FFEDD5" />
              </linearGradient>
              <linearGradient id="grad-nac" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF2F2" />
                <stop offset="100%" stopColor="#FEE2E2" />
              </linearGradient>
              <linearGradient id="grad-forensic" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F0FDF4" />
                <stop offset="100%" stopColor="#DCFCE7" />
              </linearGradient>
            </defs>

            {/* Connecting lines with markers */}
            <path
              d="M 165 80 L 215 80"
              stroke="#EA580C"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 370 80 L 420 80"
              stroke="#EA580C"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrow)"
            />
            <path
              d="M 575 80 L 625 80"
              stroke="#EA580C"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrow)"
            />

            {/* --- STEP 1: SIEM --- */}
            <g transform="translate(10, 20)">
              <rect
                x="0"
                y="0"
                width="155"
                height="120"
                rx="12"
                fill="url(#grad-siem)"
                stroke="#FDBA74"
                strokeWidth="1.5"
              />
              <rect x="12" y="-10" width="40" height="18" rx="4" fill="#EA580C" />
              <text x="32" y="3" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                STEP 1
              </text>
              <circle cx="30" cy="40" r="14" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1" />
              <path d="M26 36 L30 32 L34 36 M30 32 L30 45" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="52" y="44" fill="#1E293B" fontSize="12" fontWeight="bold">
                SIEM Alert
              </text>
              <text x="14" y="75" fill="#475569" fontSize="10" fontWeight="medium">
                • 대량 아웃바운드 탐지
              </text>
              <text x="14" y="92" fill="#475569" fontSize="10" fontWeight="medium">
                • C2 의심 통신 트래픽 식별
              </text>
              <text x="14" y="109" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                [Splunk Index Query]
              </text>
            </g>

            {/* --- STEP 2: EDR --- */}
            <g transform="translate(215, 20)">
              <rect
                x="0"
                y="0"
                width="155"
                height="120"
                rx="12"
                fill="url(#grad-edr)"
                stroke="#FDBA74"
                strokeWidth="1.5"
              />
              <rect x="12" y="-10" width="40" height="18" rx="4" fill="#EA580C" />
              <text x="32" y="3" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                STEP 2
              </text>
              <circle cx="30" cy="40" r="14" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1" />
              <rect x="23" y="33" width="14" height="14" rx="2" stroke="#EA580C" strokeWidth="1.5" />
              <path d="M27 40 L33 40" stroke="#EA580C" strokeWidth="1.5" />
              <text x="52" y="44" fill="#1E293B" fontSize="12" fontWeight="bold">
                EDR Analysis
              </text>
              <text x="14" y="75" fill="#475569" fontSize="10" fontWeight="medium">
                • svchost.exe 위장 프로세스
              </text>
              <text x="14" y="92" fill="#475569" fontSize="10" fontWeight="medium">
                • 자식 프로세스 생성 추적
              </text>
              <text x="14" y="109" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                [Process Tree Artifacts]
              </text>
            </g>

            {/* --- STEP 3: NAC --- */}
            <g transform="translate(420, 20)">
              <rect
                x="0"
                y="0"
                width="155"
                height="120"
                rx="12"
                fill="url(#grad-nac)"
                stroke="#FCA5A5"
                strokeWidth="1.5"
              />
              <rect x="12" y="-10" width="40" height="18" rx="4" fill="#EF4444" />
              <text x="32" y="3" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                STEP 3
              </text>
              <circle cx="30" cy="40" r="14" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1" />
              <path d="M25 40 L35 40 M30 35 L30 45" stroke="#EF4444" strokeWidth="1.5" transform="rotate(45 30 40)" />
              <text x="52" y="44" fill="#1E293B" fontSize="12" fontWeight="bold">
                NAC Quarantine
              </text>
              <text x="14" y="75" fill="#475569" fontSize="10" fontWeight="medium">
                • 감염 자산 즉각 격리 명령
              </text>
              <text x="14" y="92" fill="#475569" fontSize="10" fontWeight="medium">
                • 업무망/인터넷 완벽 차단
              </text>
              <text x="14" y="109" fill="#EF4444" fontSize="8" fontFamily="monospace" fontWeight="bold">
                [Status: Isolate / Blocked]
              </text>
            </g>

            {/* --- STEP 4: FORENSICS --- */}
            <g transform="translate(625, 20)">
              <rect
                x="0"
                y="0"
                width="155"
                height="120"
                rx="12"
                fill="url(#grad-forensic)"
                stroke="#86EFAC"
                strokeWidth="1.5"
              />
              <rect x="12" y="-10" width="40" height="18" rx="4" fill="#22C55E" />
              <text x="32" y="3" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                STEP 4
              </text>
              <circle cx="30" cy="40" r="14" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1" />
              <path d="M25 42 L29 45 L35 35" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <text x="52" y="44" fill="#1E293B" fontSize="12" fontWeight="bold">
                DFIR Report
              </text>
              <text x="14" y="75" fill="#475569" fontSize="10" fontWeight="medium">
                • 메모리 정밀 포렌식 수행
              </text>
              <text x="14" y="92" fill="#475569" fontSize="10" fontWeight="medium">
                • 지속성 유발 메커니즘 확인
              </text>
              <text x="14" y="109" fill="#15803D" fontSize="8" fontFamily="monospace" fontWeight="bold">
                [Incident Report Signed]
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function ProjectSIEMDetails() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides: SlideData[] = [
    {
      id: "siem_alert",
      title: "1. SIEM 대시보드 대량 아웃바운드 탐지",
      badge: "SIEM Alert",
      icon: <Activity className="w-4 h-4 text-orange-500" />,
      description: "특정 내부 호스트(192.168.x.x)에서 외부 의심 IP(187.x.x.x)를 대상으로 다수의 연결이 탐지되었습니다. 아웃바운드 세션 수가 설정된 임계치를 초과하였으며, 관련 탐지 룰과 연계 분석하여 크립토재킹 악성코드의 외부 통신 의심 정황을 식별했습니다.",
      caption: "SIEM 대시보드 분석: 특정 내부 자산이 평소와 달리 비정상적인 해외 C2 IP 대역으로 대규모 세션을 형성하는 이상 아웃바운드 이상 트래픽 발생 경보",
      renderSvg: () => (
        <img 
          src="/SlideData/siem.png" 
          alt="SIEM 대시보드 대량 아웃바운드 탐지" 
          className="w-full h-full object-contain bg-white" 
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      id: "edr_analysis",
      title: "2. EDR 심층 프로세스 트리 분석",
      badge: "EDR Analyzer",
      icon: <Cpu className="w-4 h-4 text-orange-500" />,
      description: "감염 의심 단말의 프로세스 트리를 분석하여, 정상 svchost.exe로 위장한 의심 프로세스가 비정상 경로에서 실행된 후 miner.exe를 생성한 정황을 확인했습니다. 이후 외부 의심 IP(187.x.x.x)와의 네트워크 연결 기록을 연계 분석하여 크립토재킹 악성코드의 실행 및 외부 통신 의심 행위를 식별했습니다.",
      caption: "EDR 프로세스 트리 분석: C:\\Users\\Public\\svchost.exe (정상 시스템 프로세스 위장)가 자식 프로세스로 xmr_miner.exe를 호출하여 비상식적인 CPU 장기 점유율 유발 확인",
      renderSvg: () => (
        <img 
          src="/SlideData/edr.png" 
          alt="EDR 심층 프로세스 트리 분석" 
          className="w-full h-full object-contain bg-white" 
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      id: "nac_isolation",
      title: "3. NAC 콘솔 단말 격리 조치",
      badge: "NAC Quarantine",
      icon: <Network className="w-4 h-4 text-orange-500" />,
      description: "크립토재킹 의심 행위가 확인된 단말에 대해 NAC 격리 정책을 적용했습니다. 단말의 접속 포트를 차단하고 Quarantine VLAN으로 전환하여 Isolate / Blocked 상태로 변경했으며, 내부 업무망 및 인터넷 구간 접근을 제한했습니다.",
      caption: "NAC 네트워크 제어: 감염 자산(192.168.10.45)에 대한 위협 차단 명령 실행. 상태 필드가 [Connected]에서 즉각 [Isolate / Blocked (격격)]로 상태 이전 완료",
      renderSvg: () => (
        <img 
          src="/SlideData/nac.png" 
          alt="NAC 콘솔 단말 즉각 격리 조치" 
          className="w-full h-full object-contain bg-white" 
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      id: "forensic_analysis",
      title: "4. 크립토재킹 구성 정보 및 지속성 메커니즘 정밀 분석",
      badge: "Forensics",
      icon: <Terminal className="w-4 h-4 text-orange-500" />,
      description: "격리 단말의 메모리 및 레지스트리 포렌식을 통해 채굴 풀 접속 설정과 작업 스케줄러 기반 지속성 메커니즘을 분석했습니다. 가명처리된 구성 파일 내 외부 통신 정보와 OneDriveUpdate 명칭의 PowerShell 실행 구문을 확인하여, 재부팅 이후에도 악성코드가 자동 실행되도록 구성된 정황을 식별했습니다.",
      caption: "악성 스크립트 정밀 규명: stratum+tcp 프로토콜을 이용한 광산 주소 추출 및 지속성 유지를 위한 윈도우 스케줄러 자동 등록 메커니즘 확보",
      renderSvg: () => (
        <img 
          src="/SlideData/forensic.png" 
          alt="크립토재킹 구성 정보 및 지속성 메커니즘 정밀 분석" 
          className="w-full h-full object-contain bg-[#0F172A]" 
          referrerPolicy="no-referrer"
        />
      )
    }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6">
      {/* 4-Step Incident Response Carousel */}
      <div className="space-y-4">
        <div 
          onClick={() => setLightboxOpen(true)}
          className="group relative border border-gray-200 rounded-xl overflow-hidden bg-slate-950 shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer"
        >
          {/* SVG/Img Wrapper with Responsive Aspect Ratio */}
          <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
            {slides[currentIndex].renderSvg()}

            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />

            <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white backdrop-blur-xs opacity-80 group-hover:opacity-100 hover:scale-105 transition-all">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>

            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold font-mono tracking-wider shadow-sm select-none">
              {slides[currentIndex].badge}
            </div>

            <button
              onClick={handlePrev}
              className="absolute left-3 p-2 rounded-full bg-black/60 text-white hover:bg-orange-600 transition-colors pointer-events-auto"
              title="이전 단계"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 p-2 rounded-full bg-black/60 text-white hover:bg-orange-600 transition-colors pointer-events-auto"
              title="다음 단계"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Thumbnail Selector Row */}
          <div className="p-3 bg-gray-50 border-t border-gray-150 grid grid-cols-4 gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                className={`p-1.5 rounded-lg border text-left transition-all flex items-center gap-1.5 cursor-pointer ${
                  currentIndex === idx 
                    ? "bg-white border-orange-500 shadow-xs ring-1 ring-orange-500/10" 
                    : "bg-slate-50 border-gray-200 hover:bg-white hover:border-gray-300"
                }`}
              >
                <div className={`p-1 rounded-md ${currentIndex === idx ? "bg-orange-50" : "bg-gray-100"}`}>
                  {slide.icon}
                </div>
                <div className="hidden sm:block overflow-hidden">
                  <p className={`text-[10px] font-bold truncate ${currentIndex === idx ? "text-orange-600" : "text-gray-700"}`}>
                    Step {idx + 1}
                  </p>
                  <p className="text-[8px] text-gray-400 truncate">
                    {slide.badge}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Caption */}
          <div className="px-4 py-3 bg-white border-t border-gray-100 space-y-1">
            <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              {slides[currentIndex].title}
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed text-justify">
              {slides[currentIndex].description}
            </p>
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxOpen && (
          <div 
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4 md:p-6"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between text-white py-2 px-4 select-none">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold bg-orange-600 px-2.5 py-1 rounded-full">
                  {slides[currentIndex].badge}
                </span>
                <span className="text-xs text-gray-400 font-mono">
                  {currentIndex + 1} / {slides.length}
                </span>
              </div>
              <button
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual stage */}
            <div 
              className="flex-1 flex items-center justify-between relative max-w-5xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handlePrev}
                className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-orange-600 hover:scale-105 border border-white/10 transition-all cursor-pointer shadow-lg"
                title="이전 단계 (←)"
              >
                <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
              </button>

              <div className="w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden px-4 md:px-16">
                <div className="w-full max-w-4xl max-h-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                  {slides[currentIndex].renderSvg()}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="absolute right-2 md:right-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-orange-600 hover:scale-105 border border-white/10 transition-all cursor-pointer shadow-lg"
                title="다음 단계 (→)"
              >
                <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
              </button>
            </div>

            {/* Bottom Bar: Detailed Caption */}
            <div 
              className="text-center py-4 select-none px-6 space-y-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-sm font-bold text-white max-w-2xl mx-auto">
                {slides[currentIndex].title}
              </h3>
              <p className="text-xs text-gray-400 max-w-3xl mx-auto leading-relaxed text-justify">
                {slides[currentIndex].caption}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Process Workflow Diagram (Embedded in layout) */}
      <div className="pt-2">
        <IncidentResponseDiagram />
      </div>

      {/* Custom Detail Block for SIEM / EDR Incident Response */}
      <div className="space-y-4 border border-gray-200 rounded-xl p-5 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-gray-150 pb-2.5">
          <span className="text-lg">💡</span>
          <h4 className="text-sm font-bold text-gray-900 tracking-tight">
            주요 침해사고 대응 및 트러블슈팅 성과
          </h4>
        </div>

        <div className="bg-orange-50/50 border border-orange-100 rounded-lg p-3">
          <p className="text-xs font-bold text-orange-800">
            [SIEM·EDR 연계 분석 기반 악성코드 초동 대응 및 포렌식]
          </p>
        </div>

        {/* 상황 */}
        <div className="space-y-1.5">
          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            상황 (Situation)
          </h5>
          <ul className="space-y-1 pl-4 border-l-2 border-gray-200">
            <li className="text-xs text-gray-700 leading-relaxed">
              인터넷망에서 SIEM을 통해 특정 호스트의 비정상적인 아웃바운드 세션 연속 이벤트 탐지.
            </li>
            <li className="text-xs text-gray-700 leading-relaxed">
              Lateral Movement 방지를 위한 신속한 단말 제어 및 호스트 레벨에서의 정확한 악성 프로세스 식별 요구.
            </li>
          </ul>
        </div>

        {/* 수행 활동 */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            수행 활동 (Actions)
          </h5>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="bg-slate-50 border border-gray-150 rounded-lg p-3 space-y-1">
              <span className="text-[10px] font-mono font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-150">
                1. SIEM 1차 탐지
              </span>
              <p className="text-xs text-gray-700 leading-relaxed pt-0.5">
                로그 분석 중 임계치를 초과한 아웃바운드 트래픽 및 위협 인텔리전스 기반의 악성 C2 IP 통신 이력을 식별하여 대상 내부 IP 도출.
              </p>
            </div>
            <div className="bg-slate-50 border border-gray-150 rounded-lg p-3 space-y-1">
              <span className="text-[10px] font-mono font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-150">
                2. EDR 2차 심층 분석
              </span>
              <p className="text-xs text-gray-700 leading-relaxed pt-0.5">
                해당 단말의 EDR 솔루션을 활용하여 프로세스 트리 및 행위 로그 분석 수행. 시스템 프로세스로 위장하여 CPU 과점유를 유발하는 크립토재킹 악성코드의 실행 징후 및 파일 생성 행위 확인.
              </p>
            </div>
            <div className="bg-slate-50 border border-gray-150 rounded-lg p-3 space-y-1">
              <span className="text-[10px] font-mono font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-150">
                3. NAC 격리 조치
              </span>
              <p className="text-xs text-gray-700 leading-relaxed pt-0.5">
                Lateral Movement 및 데이터 유출을 원천 차단하기 위해 NAC을 통해 해당 PC의 네트워크를 즉각 격리.
              </p>
            </div>
            <div className="bg-slate-50 border border-gray-150 rounded-lg p-3 space-y-1">
              <span className="text-[10px] font-mono font-bold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-150">
                4. 포렌식 수행 및 보고
              </span>
              <p className="text-xs text-gray-700 leading-relaxed pt-0.5">
                격리된 단말을 대상으로 호스트 기반 디지털 포렌식을 수행하여 Drive-by Download 등 최초 진입 경로 및 시스템 아티팩트 분석. 분석 결과를 바탕으로 NCSC 가이드라인에 부합하는 침해사고 분석 결과 보고서 작성.
              </p>
            </div>
          </div>
        </div>

        {/* 결과 */}
        <div className="space-y-1.5">
          <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            결과 (Outcomes)
          </h5>
          <ul className="space-y-1 pl-4 border-l-2 border-emerald-200">
            <li className="text-xs text-gray-700 leading-relaxed flex items-start gap-1">
              <span className="text-emerald-500 mt-0.5 font-bold">✓</span>
              <span>최초 탐지부터 NAC 격리까지의 MTTD/MTTR을 최소화하여 동일 네트워크 대역 내 추가 감염률 0% 달성.</span>
            </li>
            <li className="text-xs text-gray-700 leading-relaxed flex items-start gap-1">
              <span className="text-emerald-500 mt-0.5 font-bold">✓</span>
              <span>포렌식을 통해 확보한 악성 IOC(MD5/SHA-256 해시, C2 IP)를 방화벽 및 IPS 정책에 즉시 피드백하여 선제적 방어 체계 고도화.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
