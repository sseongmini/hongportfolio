import { AWARDS_DATA, EDUCATION_DATA, CERTIFICATES_DATA, LANGUAGES_DATA } from "../data";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const SPECIALIZED_TRAINING_DATA = [
  {
    title: "모바일 포렌식 실무",
    issuer: "GMDSoft",
    period: "2025.11"
  },
  {
    title: "EnCase 디지털포렌식 분석 실무",
    issuer: "(주)JETCO",
    period: "2025.09"
  },
  {
    title: "ISO/IEC 17025 운영 실무",
    issuer: "KAB한국인정지원센터",
    period: "2024.09"
  },
  {
    title: "침해사고 조사 및 대응 실무",
    issuer: "(주)인섹시큐리티",
    period: "2024.11"
  },
  {
    title: "포렌식을 활용한 기업보안사고대응",
    issuer: "KISA",
    period: "2022.06"
  }
];

export default function OtherSections() {
  const [isTrainingExpanded, setIsTrainingExpanded] = useState(false);

  return (
    <div className="bg-white">
      
      {/* 1. Awards Panel */}
      <section id="awards" className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Section Title: Awards */}
          <div className="border-b border-gray-200 pb-3 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Awards</h2>
          </div>

          <div className="space-y-10">
            {AWARDS_DATA.map((award) => (
              <div
                key={award.title}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
              >
                {/* Left Column: Date */}
                <div className="md:col-span-1">
                  <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                    {award.date}
                  </span>
                </div>

                {/* Right Column: Details */}
                <div className="md:col-span-3 space-y-2">
                  <h3 className="text-base font-bold text-gray-900 flex items-center justify-between gap-2">
                    <span>{award.title}</span>
                    {award.prize && (
                      <span className="inline-flex items-center text-xs font-semibold px-2 py-0.5 bg-orange-50 text-orange-600 rounded border border-orange-200 shrink-0">
                        {award.prize}
                      </span>
                    )}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">
                    {award.subtitle}
                  </p>
                  {award.description && (
                    <p className="text-xs text-gray-600 leading-relaxed text-justify">
                      {award.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Education Panel */}
      <section id="education" className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Section Title: Education */}
          <div className="border-b border-gray-200 pb-3 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Education</h2>
          </div>

          <div className="space-y-10">
            {EDUCATION_DATA.map((edu) => (
              <div
                key={edu.school}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
              >
                {/* Left Column: Period */}
                <div className="md:col-span-1">
                  <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                    {edu.period}
                  </span>
                </div>

                {/* Right Column: Details */}
                <div className="md:col-span-3 space-y-2">
                  <h3 className="text-base font-bold text-gray-900">
                    {edu.school}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">
                    {edu.major}
                  </p>
                  
                  {edu.details && (
                    <p className="text-xs text-gray-500 italic leading-relaxed">
                      {edu.details}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Certificates Panel */}
      <section id="certificates" className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Section Title: Certificates */}
          <div className="border-b border-gray-200 pb-3 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Certificates</h2>
          </div>

          <div className="space-y-10">
            {CERTIFICATES_DATA.map((cert) => (
              <div
                key={cert.name}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
              >
                {/* Left Column: Date */}
                <div className="md:col-span-1">
                  <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                    {cert.date}
                  </span>
                </div>

                {/* Right Column: Details */}
                <div className="md:col-span-3 space-y-1">
                  <h3 className="text-base font-bold text-gray-900">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Training Sub-section (Slightly smaller title) */}
          <div className="border-b border-gray-200 pb-3 mt-12 mb-8">
            <h3 className="text-xl font-bold text-gray-800 tracking-tight">Training</h3>
          </div>

          <div className="bg-gray-50/50 p-4 rounded-lg border border-gray-100 transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8">
              {/* Left Column: Period */}
              <div className="md:col-span-1">
                <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                  2022.04 ~ 2025.12
                </span>
              </div>

              {/* Right Column: Details */}
              <div className="md:col-span-3 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-gray-900">
                    디지털 포렌식 전문 교육 수료 내역
                  </h4>
                  <button
                    onClick={() => setIsTrainingExpanded(!isTrainingExpanded)}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-orange-50 text-orange-600 hover:bg-orange-100 border border-orange-200 text-xs font-semibold transition-colors cursor-pointer animate-none"
                  >
                    <span>{isTrainingExpanded ? "접기" : "자세히 보기"}</span>
                    {isTrainingExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-xs font-semibold text-orange-600">
                  정부 산하 및 공인 인증기관 실무 연수
                </p>

                <div className="mt-2">
                  {isTrainingExpanded ? (
                    <div className="mt-4 border border-gray-200 rounded overflow-hidden bg-white shadow-xs">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 text-gray-600 font-bold text-xs border-b border-gray-200">
                            <th className="p-2.5">교육내역 (Course)</th>
                            <th className="p-2.5">기관명 (Organization)</th>
                            <th className="p-2.5 w-28">기간 (Period)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-150 text-xs text-gray-700">
                          {SPECIALIZED_TRAINING_DATA.map((item) => (
                            <tr key={item.title} className="hover:bg-gray-50/50">
                              <td className="p-2.5 font-semibold text-gray-900">{item.title}</td>
                              <td className="p-2.5 text-gray-700">{item.issuer}</td>
                              <td className="p-2.5 font-mono text-gray-500">{item.period}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p 
                      onClick={() => setIsTrainingExpanded(true)}
                      className="text-xs text-gray-500 hover:text-orange-600 transition-colors cursor-pointer flex items-center gap-1 mt-1 font-medium underline decoration-dashed decoration-gray-300 hover:decoration-orange-500"
                    >
                      <span>• {SPECIALIZED_TRAINING_DATA.length}개의 전문 교육 상세 내역 보기 (교육내역, 기관명, 기간 등)</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Languages Panel */}
      <section id="languages" className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Section Title: Languages */}
          <div className="border-b border-gray-200 pb-3 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Languages</h2>
          </div>

          <div className="space-y-10">
            {LANGUAGES_DATA.map((lang) => (
              <div
                key={lang.name}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
              >
                {/* Left Column: Date */}
                <div className="md:col-span-1">
                  <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                    {lang.date}
                  </span>
                </div>

                {/* Right Column: Details */}
                <div className="md:col-span-3 space-y-1">
                  <h3 className="text-base font-bold text-gray-900">
                    {lang.name}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600">{lang.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
