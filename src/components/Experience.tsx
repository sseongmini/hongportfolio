import { EXPERIENCE_DATA } from "../data";

export default function Experience() {
  return (
    <section id="career" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="border-b border-gray-200 pb-3 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Career</h2>
        </div>

        {/* Experience List in Grid */}
        <div className="space-y-12">
          {EXPERIENCE_DATA.map((exp) => (
            <div
              key={exp.company}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-10 last:border-0 last:pb-0"
            >
              {/* Left Column: Period */}
              <div className="md:col-span-1">
                <span className="text-sm font-semibold font-mono text-gray-500 bg-gray-50 px-2.5 py-1 rounded border border-gray-150 block w-fit">
                  {exp.period}
                </span>
              </div>

              {/* Right Column: Content */}
              <div className="md:col-span-3 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {exp.company}
                  </h3>
                  <p className="text-xs font-semibold text-orange-600 mt-1">
                    {exp.role}
                  </p>
                </div>

                <p className="text-sm text-gray-700 font-medium">
                  {exp.description}
                </p>

                {/* Key Accomplishments bullets */}
                <ul className="space-y-2">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-sm text-gray-600 leading-relaxed text-justify flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-[7.5px] shrink-0 select-none" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.techs.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded border border-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Custom PDF press release links for 한국저작권보호원 */}
                {exp.company === "(재)한국저작권보호원" && (
                  <div className="pt-4 mt-5 border-t border-dashed border-gray-200 pl-5">
                    <ul className="space-y-2">
                      <li className="text-xs flex items-start gap-2">
                        <svg 
                          className="w-2 h-2 text-orange-500 mt-[4.5px] shrink-0 fill-current select-none" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <a
                          href="/SlideData/azitoon_press_release.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-orange-600 hover:underline transition-colors font-medium"
                        >
                          웹툰·웹소설 불법유통 사이트 ‘아지툰’ 운영자 구속기소 (2024.08.27 보도자료)
                        </a>
                      </li>
                      <li className="text-xs flex items-start gap-2">
                        <svg 
                          className="w-2 h-2 text-orange-500 mt-[4.5px] shrink-0 fill-current select-none" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <a
                          href="/SlideData/yubin_archive_press_release.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-orange-600 hover:underline transition-colors font-medium"
                        >
                          텔레그램 불법 공유방 ‘유빈아카이브’ 폐쇄 및 운영자 검거 (2025.08.12 보도자료)
                        </a>
                      </li>
                    </ul>
                  </div>
                )}

                {/* Custom article links for 이글루코퍼레이션 */}
                {exp.company === "(주)이글루코퍼레이션" && (
                  <div className="pt-4 mt-5 border-t border-dashed border-gray-200 pl-5">
                    <ul className="space-y-2">
                      <li className="text-xs flex items-start gap-2">
                        <svg 
                          className="w-2 h-2 text-orange-500 mt-[4.5px] shrink-0 fill-current select-none" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <a
                          href="https://www.igloo.co.kr/security-information/%ED%81%B4%EB%9D%BC%EC%9A%B0%EB%93%9C-%ED%99%98%EA%B2%BD%EC%9D%98-%EB%B3%B4%EC%95%88%EC%82%AC%EA%B3%A0-%EC%82%AC%EB%A1%80%EB%B6%84%EC%84%9D%EC%9D%84-%ED%86%B5%ED%95%9C-%EB%8C%80%EC%9D%91%EB%B0%A9/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-orange-600 hover:underline transition-colors font-medium"
                        >
                          클라우드 환경의 보안사고 사례분석을 통한 대응방안 (2023.11.20)
                        </a>
                      </li>
                      <li className="text-xs flex items-start gap-2">
                        <svg 
                          className="w-2 h-2 text-orange-500 mt-[4.5px] shrink-0 fill-current select-none" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <a
                          href="https://www.igloo.co.kr/security-information/refsresilient-file-system-%EB%B0%8F-%EC%A0%80%EB%84%90%EB%A7%81-%EB%B6%84%EC%84%9D/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-orange-600 hover:underline transition-colors font-medium"
                        >
                          ReFS(Resilient File System) 및 저널링 분석 (2024.01.31)
                        </a>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
