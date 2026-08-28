import { INTRODUCE_DATA } from "../data";
import { motion } from "motion/react";

const profileImg = "/ProfileData/홍성민.jpg";

export default function About() {
  return (
    <section id="introduce" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="border-b border-gray-200 pb-3 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Introduce</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          {/* Left Column: Avatar */}
          <div className="md:col-span-1 flex justify-center md:justify-start">
            <div className="w-36 h-36 rounded-full border-2 border-orange-500/20 overflow-hidden bg-gray-50 flex items-center justify-center shadow-md relative group shrink-0">
              <img
                src={profileImg}
                alt="홍성민"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-350 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                  if (sibling) sibling.style.display = 'flex';
                }}
              />
              <div 
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-slate-800 text-white p-2 text-center select-none"
                style={{ display: 'none' }}
              >
                <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-1">
                  <span className="text-orange-500 text-xs font-mono font-bold">DF</span>
                </div>
                <span className="text-sm font-bold tracking-wide font-sans text-gray-100">홍성민</span>
                <span className="text-[8px] font-mono text-orange-400 font-semibold uppercase tracking-widest">Forensics</span>
              </div>
            </div>
          </div>

          {/* Right Column: Intro text */}
          <div className="md:col-span-3 space-y-4">
            {INTRODUCE_DATA.description.map((paragraph, idx) => (
              <p key={idx} className="text-gray-700 text-sm leading-relaxed text-justify whitespace-pre-line">
                {paragraph}
              </p>
            ))}

            {/* Design quotes section */}
            <div className="mt-8 p-4 bg-orange-50/50 border border-orange-100/60 rounded-xl relative overflow-hidden">
              <span className="absolute right-3 bottom-0 text-7xl font-serif text-orange-200/45 select-none pointer-events-none">”</span>
              <p className="text-xs sm:text-sm font-semibold text-orange-900/80 italic leading-relaxed">
                "앞으로도 변화하는 위협 환경에 대응하며, 조직의 자산과 서비스가 안전하게 운영될 수 있도록 분석·탐지·대응 역량을 지속적으로 고도화하는 정보보안 전문가가 되겠습니다."
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
