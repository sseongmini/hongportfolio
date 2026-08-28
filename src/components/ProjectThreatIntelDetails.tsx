import React, { useState, useEffect } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2,
  Terminal,
  Globe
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

export default function ProjectThreatIntelDetails() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides: SlideData[] = [
    {
      id: "osint_topology",
      title: "1. 불법 사이트 유통망 분석 및 서버 데이터베이스 추적",
      badge: "OSINT Topology",
      icon: <Globe className="w-4 h-4 text-orange-500" />,
      description: "오픈소스 인텔리전스(OSINT)를 기반으로 불법 유통망의 배후 서버를 추적하고, 지리적으로 분산된 서버 인프라의 연계 관계를 시각화한 토폴로지입니다. 도메인 우회 경로 및 실시간 트래픽 분석을 통해 위협 행위자 그룹이 운용하는 인프라의 활동 범위를 정밀 규명하였습니다.",
      caption: "불법 사이트 유통망 분석 및 해외 연계 서버 추적 토폴로지",
      renderSvg: () => (
        <img 
          src="/SlideData/osint_1.png" 
          alt="불법 사이트 유통망 분석 및 서버 데이터베이스 추적" 
          className="w-full h-full object-contain bg-slate-900" 
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      id: "ti_tracking",
      title: "2. 핵심 행위자 식별 및 범죄 연관성 정밀 프로파일링",
      badge: "TI Tracking",
      icon: <Terminal className="w-4 h-4 text-orange-500" />,
      description: "수집된 OSINT 데이터를 바탕으로 불법 행위의 핵심 관계자(Person, 여권번호, 연락처 등)를 식별하고, 이들이 점유한 디지털 자산과 인프라 간의 상관관계를 분석하였습니다. 특히, 식별된 행위자가 이용하는 다중 국적 기반의 개인정보 및 통신 경로를 역추적하여 위협 행위자의 실체를 프로파일링하였으며, 이를 통해 잠재적인 범죄 수익 경로를 파악함으로써 실질적인 대응 타깃을 구체화하였습니다.",
      caption: "핵심 행위자 식별 및 범죄 연관성 정밀 프로파일링",
      renderSvg: () => (
        <img 
          src="/SlideData/osint_2.png" 
          alt="핵심 행위자 식별 및 범죄 연관성 정밀 프로파일링" 
          className="w-full h-full object-contain bg-slate-900" 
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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === "ArrowLeft") {
          setCurrentIndex((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
        } else if (e.key === "ArrowRight") {
          setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
        } else if (e.key === "Escape") {
          setLightboxOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, slides.length]);

  return (
    <div className="space-y-4">
      {/* Interactive Visual Stage */}
      <div 
        onClick={() => setLightboxOpen(true)}
        className="group relative border border-gray-200 rounded-xl overflow-hidden bg-slate-950 shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer"
      >
        {/* Wrapper with Responsive Aspect Ratio */}
        <div className="relative aspect-video bg-slate-900 flex items-center justify-center overflow-hidden">
          {slides[currentIndex].renderSvg()}

          {/* Left/Right Overlays on Desktop Hover */}
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />

          {/* Expand Button Overlay */}
          <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white backdrop-blur-xs opacity-80 group-hover:opacity-100 hover:scale-105 transition-all">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>

          {/* Quick Slide Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-orange-600 text-white text-[10px] font-bold font-mono tracking-wider shadow-sm select-none">
            {slides[currentIndex].badge}
          </div>

          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-3 p-2 rounded-full bg-black/60 text-white hover:bg-orange-600 transition-colors pointer-events-auto"
            title="이전 단계"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-3 p-2 rounded-full bg-black/60 text-white hover:bg-orange-600 transition-colors pointer-events-auto"
            title="다음 단계"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Thumbnail Selector Row */}
        <div className="p-3 bg-gray-50 border-t border-gray-150 grid grid-cols-2 gap-2">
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
            {/* Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-2 md:left-4 z-10 p-3 rounded-full bg-black/60 text-white hover:bg-orange-600 hover:scale-105 border border-white/10 transition-all cursor-pointer shadow-lg"
              title="이전 단계 (←)"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
            </button>

            {/* Main Stage Image */}
            <div className="w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden px-4 md:px-16">
              <div className="w-full max-w-4xl max-h-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                {slides[currentIndex].renderSvg()}
              </div>
            </div>

            {/* Next Arrow */}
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
  );
}
