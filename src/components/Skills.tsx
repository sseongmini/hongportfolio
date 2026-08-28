import { SKILLS_DATA } from "../data";
import { motion } from "motion/react";

export default function Skills() {
  return (
    <section id="skills" className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="border-b border-gray-200 pb-3 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Skills</h2>
        </div>

        {/* Skills List in Grid */}
        <div className="space-y-8">
          {SKILLS_DATA.map((category) => (
            <div
              key={category.title}
              className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
            >
              {/* Left Column: Category name */}
              <div className="md:col-span-1">
                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                  {category.title}
                </h3>
              </div>

              {/* Right Column: Category description and items */}
              <div className="md:col-span-3 space-y-3">
                <p className="text-sm text-gray-500 leading-relaxed text-justify">
                  {category.description}
                </p>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-800">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded border bg-gray-50 text-gray-700 border-gray-100"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
