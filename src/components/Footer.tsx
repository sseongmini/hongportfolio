import { INTRODUCE_DATA } from "../data";
import { ArrowUp, Mail } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white text-gray-500 py-12 border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Top footer deck */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-100 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-gray-900 font-bold text-lg tracking-tight">
              <span>{INTRODUCE_DATA.name}</span>
              <span className="text-xs font-semibold bg-gray-50 border border-gray-200 px-2 py-0.5 rounded text-orange-600">
                {INTRODUCE_DATA.title}
              </span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={INTRODUCE_DATA.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-all border border-gray-200"
              title="Naver Blog"
            >
              <span className="font-bold text-xs select-none">B.</span>
            </a>
            <a
              href={`mailto:${INTRODUCE_DATA.email}`}
              className="w-9 h-9 flex items-center justify-center rounded bg-gray-50 hover:bg-gray-100 text-gray-600 hover:text-gray-900 transition-all border border-gray-200"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 flex items-center justify-center rounded bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-xs cursor-pointer ml-2"
              title="맨 위로 이동"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom footer metadata */}
        <div className="flex justify-center text-xs text-gray-400">
          <span className="font-mono">Last Updated: {INTRODUCE_DATA.lastUpdated}</span>
        </div>

      </div>
    </footer>
  );
}
