import { ProjectItem } from "../types";
import { PROJECTS_DATA } from "../data";
import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import ProjectThreatIntelDetails from "./ProjectThreatIntelDetails";
import ProjectTelegramForensicsDetails from "./ProjectTelegramForensicsDetails";
import ProjectSIEMDetails from "./ProjectSIEMDetails";

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="border-b border-gray-200 pb-3 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Projects</h2>
        </div>

        {/* Projects List in Grid */}
        <div className="space-y-12">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-10 last:border-0 last:pb-0"
            >
              {/* Left Column: Period */}
              <div className="md:col-span-1">
                <span className="text-xs font-semibold font-mono text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-150 inline-block">
                  {project.period}
                </span>
              </div>

              {/* Right Column: Details */}
              <div className="md:col-span-3 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-1.5">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-700 font-medium leading-relaxed">
                  {project.description[0]}
                </p>

                {/* Bullets */}
                <ul className="space-y-1.5 pl-0">
                  {project.description.slice(1).map((desc, dIdx) => (
                    <li key={dIdx} className="text-xs text-gray-600 leading-relaxed text-justify flex items-start gap-1.5">
                      <span className="text-orange-400 mt-1 shrink-0 select-none">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {project.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono bg-gray-50 text-gray-500 px-2 py-0.5 rounded border border-gray-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Detail View Trigger */}
                {project.id !== "project_infra_hardening" && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors cursor-pointer"
                    >
                      <span>상세 분석 결과 보기</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Info Modal */}
        <AnimatePresence>
          {activeProject && (
            <div
              className="fixed inset-0 z-50 bg-gray-900/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
              onClick={() => setActiveProject(null)}
            >
              <div
                className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col border border-gray-200"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-5 border-b border-gray-200 flex justify-between items-start bg-gray-50">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono font-medium text-gray-500">
                        {activeProject.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{activeProject.title}</h3>
                  </div>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto space-y-6 flex-1">
                  
                  {/* Modular Project-Specific Visualization Component */}
                  {activeProject.id === "project_threat_intel" && <ProjectThreatIntelDetails />}
                  {activeProject.id === "project_telegram_forensics" && <ProjectTelegramForensicsDetails />}
                  {activeProject.id === "project_siem_optimization" && <ProjectSIEMDetails />}

                  {/* Accomplishments */}
                  {activeProject.id !== "project_siem_optimization" && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                        상세 성과 및 수사공조 분석 성과
                      </h4>
                      <ul className="space-y-2">
                        {(activeProject.details || activeProject.description).map((point, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed text-justify">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-[7.5px] shrink-0 select-none" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Tools */}
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                      활용 분석 도구 및 환경
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.techs.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Modal Footer */}
                <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end">
                  <button
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-1.5 rounded bg-white border border-gray-200 hover:bg-gray-100 font-semibold text-xs text-gray-700 transition-colors cursor-pointer"
                  >
                    창 닫기
                  </button>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
