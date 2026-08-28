import React, { useState, useEffect } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2 
} from "lucide-react";

export default function ProjectTelegramForensicsDetails() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [anydeskSubIdx, setAnydeskSubIdx] = useState(0);
  const [telegramSubIdx, setTelegramSubIdx] = useState(0);
  const [activeGroup, setActiveGroup] = useState<"anydesk" | "telegram" | null>(null);
  const [activeGroupIdx, setActiveGroupIdx] = useState<number>(0);

  const anydeskImages = [
    {
      url: "/SlideData/anydesk_1.png",
      label: "AnyDesk 프로그램 설정 정보 및 저장 경로 확인"
    },
    {
      url: "/SlideData/anydesk_2.png",
      label: "AnyDesk 로그 파일 분석을 통해 원격 접속 이력 확인 (ad.trace)"
    }
  ];

  const telegramImages = [
    {
      url: "/SlideData/telegram_1.png",
      label: "현장 내 PC 및 모바일 기기 확보 후 디지털 증거 선별 압수 진행"
    },
    {
      url: "/SlideData/telegram_2.png",
      label: "Telegram 내 지갑 주소 확보 후 가상자산 분석"
    },
    {
      url: "/SlideData/telegram_3.png",
      label: "가상자산 트랜잭션 내역 분석 후 범행 거래내역 검증 수행"
    }
  ];

  const activeImages = activeGroup === "anydesk" ? anydeskImages : telegramImages;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeGroup === null) return;
      const images = activeGroup === "anydesk" ? anydeskImages : telegramImages;
      if (e.key === "ArrowLeft") {
        const nextIdx = activeGroupIdx > 0 ? activeGroupIdx - 1 : images.length - 1;
        setActiveGroupIdx(nextIdx);
        if (activeGroup === "anydesk") setAnydeskSubIdx(nextIdx);
        else setTelegramSubIdx(nextIdx);
      } else if (e.key === "ArrowRight") {
        const nextIdx = activeGroupIdx < images.length - 1 ? activeGroupIdx + 1 : 0;
        setActiveGroupIdx(nextIdx);
        if (activeGroup === "anydesk") setAnydeskSubIdx(nextIdx);
        else setTelegramSubIdx(nextIdx);
      } else if (e.key === "Escape") {
        setActiveGroup(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeGroup, activeGroupIdx]);

  return (
    <div className="space-y-3">
      {/* Grid of Screenshots for Telegram Forensics Project */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Card 1: AnyDesk Forensics */}
        <div 
          className="group relative border border-gray-200 rounded-lg overflow-hidden bg-gray-950 shadow-xs hover:shadow-md transition-all flex flex-col cursor-pointer"
          onClick={() => {
            setActiveGroup("anydesk");
            setActiveGroupIdx(anydeskSubIdx);
          }}
        >
          {/* Image Preview Box */}
          <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
            <img 
              src={anydeskImages[anydeskSubIdx].url} 
              alt={anydeskImages[anydeskSubIdx].label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-101"
            />
            
            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between px-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAnydeskSubIdx((prev) => (prev === 0 ? 1 : 0));
                }}
                className="p-1.5 rounded-full bg-black/60 text-white/90 hover:bg-orange-600 hover:text-white transition-all border border-white/10 shadow-lg cursor-pointer"
                title="이전 이미지"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="p-2 rounded-full bg-white/10 text-white backdrop-blur-xs hover:bg-white/20 transition-colors shadow-xs">
                <Maximize2 className="w-4 h-4 text-white" />
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setAnydeskSubIdx((prev) => (prev === 0 ? 1 : 0));
                }}
                className="p-1.5 rounded-full bg-black/60 text-white/90 hover:bg-orange-600 hover:text-white transition-all border border-white/10 shadow-lg cursor-pointer"
                title="다음 이미지"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bullet Dots */}
            <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1.5">
              {anydeskImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAnydeskSubIdx(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    anydeskSubIdx === idx ? "bg-orange-500 w-4" : "bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            {/* Top Badge Info */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-[10px] text-gray-300 font-sans font-medium border border-white/10">
              AnyDesk 분석 ({anydeskSubIdx + 1}/2)
            </div>
          </div>

          {/* Caption Section */}
          <div className="p-3 bg-gray-50/80 border-t border-gray-150 flex-1 flex flex-col justify-center">
            <p className="text-xs font-semibold text-gray-800 leading-relaxed text-center">
              AnyDesk 포렌식 분석을 통해 원격 접속 이력 및 증거 확보
            </p>
          </div>
        </div>

        {/* Card 2: Telegram Forensics */}
        <div 
          className="group relative border border-gray-200 rounded-lg overflow-hidden bg-gray-950 shadow-xs hover:shadow-md transition-all flex flex-col cursor-pointer"
          onClick={() => {
            setActiveGroup("telegram");
            setActiveGroupIdx(telegramSubIdx);
          }}
        >
          {/* Image Preview Box */}
          <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
            <img 
              src={telegramImages[telegramSubIdx].url} 
              alt={telegramImages[telegramSubIdx].label}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-101"
            />
            
            {/* Overlay on Hover */}
            <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between px-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setTelegramSubIdx((prev) => (prev === 0 ? telegramImages.length - 1 : prev - 1));
                }}
                className="p-1.5 rounded-full bg-black/60 text-white/90 hover:bg-orange-600 hover:text-white transition-all border border-white/10 shadow-lg cursor-pointer"
                title="이전 이미지"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="p-2 rounded-full bg-white/10 text-white backdrop-blur-xs hover:bg-white/20 transition-colors shadow-xs">
                <Maximize2 className="w-4 h-4 text-white" />
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setTelegramSubIdx((prev) => (prev === telegramImages.length - 1 ? 0 : prev + 1));
                }}
                className="p-1.5 rounded-full bg-black/60 text-white/90 hover:bg-orange-600 hover:text-white transition-all border border-white/10 shadow-lg cursor-pointer"
                title="다음 이미지"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bullet Dots */}
            <div className="absolute bottom-2 inset-x-0 flex items-center justify-center gap-1.5">
              {telegramImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTelegramSubIdx(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    telegramSubIdx === idx ? "bg-orange-500 w-4" : "bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            {/* Top Badge Info */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/75 text-[10px] text-gray-300 font-sans font-medium border border-white/10">
              Telegram 분석 ({telegramSubIdx + 1}/3)
            </div>
          </div>

          {/* Caption Section */}
          <div className="p-3 bg-gray-50/80 border-t border-gray-150 flex-1 flex flex-col justify-center">
            <p className="text-xs font-semibold text-gray-800 leading-relaxed text-center">
              Telegram 채팅 내역 및 가상자산 포렌식 분석
            </p>
          </div>
        </div>

      </div>

      {/* Lightbox Overlay */}
      {activeGroup !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col justify-between p-4"
          onClick={() => setActiveGroup(null)}
        >
          {/* Top Bar of Lightbox */}
          <div className="flex items-center justify-between text-white py-2 px-4 select-none">
            <span className="text-xs font-mono font-bold bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-xs">
              {activeGroup === "anydesk" ? "AnyDesk 분석" : "Telegram 분석"} ({activeGroupIdx + 1} / {activeImages.length})
            </span>
            <button
              onClick={() => setActiveGroup(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer backdrop-blur-xs"
              title="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Interactive Stage */}
          <div className="flex-1 flex items-center justify-between relative max-w-5xl w-full mx-auto" onClick={(e) => e.stopPropagation()}>
            {/* Prev Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                const nextIdx = activeGroupIdx > 0 ? activeGroupIdx - 1 : activeImages.length - 1;
                setActiveGroupIdx(nextIdx);
                if (activeGroup === "anydesk") setAnydeskSubIdx(nextIdx);
                else setTelegramSubIdx(nextIdx);
              }}
              className="absolute left-2 sm:left-4 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/80 hover:text-orange-500 border border-white/10 transition-all cursor-pointer backdrop-blur-xs shadow-lg"
              title="이전 이미지 (←)"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Image Viewer Frame */}
            <div className="w-full h-[65vh] flex items-center justify-center overflow-hidden px-12">
              <img 
                src={activeImages[activeGroupIdx].url} 
                alt={activeImages[activeGroupIdx].label} 
                className="max-w-full max-h-full object-contain rounded-md select-none shadow-2xl transition-all duration-300"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Next Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                const nextIdx = activeGroupIdx < activeImages.length - 1 ? activeGroupIdx + 1 : 0;
                setActiveGroupIdx(nextIdx);
                if (activeGroup === "anydesk") setAnydeskSubIdx(nextIdx);
                else setTelegramSubIdx(nextIdx);
              }}
              className="absolute right-2 sm:right-4 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/80 hover:text-orange-500 border border-white/10 transition-all cursor-pointer backdrop-blur-xs shadow-lg"
              title="다음 이미지 (→)"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>
          </div>

          {/* Bottom Bar: Caption */}
          <div className="text-center py-4 select-none px-6">
            <p className="text-sm font-semibold text-gray-200 tracking-wide max-w-2xl mx-auto">
              {activeImages[activeGroupIdx].label}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
