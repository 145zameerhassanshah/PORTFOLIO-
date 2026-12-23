import React from "react";
import { SkillsInfo } from "../../constants";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-purple-400 bg-purple-500/10 border border-purple-500/30 px-4 py-1.5 rounded-full">
            Technical Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
            Core Engineering Stack.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl text-base sm:text-lg leading-relaxed">
            Production technologies across full-stack web architecture, custom
            ERP systems, applied machine learning, RAG retrieval, and Linux/Docker
            deployment.
          </p>
        </div>

        {/* Wide 2-Column Capability Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SkillsInfo.map((category, index) => {
            const isLastOddItem =
              SkillsInfo.length % 2 === 1 && index === SkillsInfo.length - 1;

            return (
              <div
                key={category.title}
                className={`group bg-[#110e1b]/90 border border-gray-800 hover:border-purple-500/60 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/15 ${
                  isLastOddItem ? "md:col-span-2" : ""
                }`}
              >
                {/* Category Header */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-gray-800/80">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {category.title}
                  </h3>
                  <span className="text-xs font-semibold text-purple-300 bg-[#1e1830] border border-purple-500/25 px-3 py-1 rounded-full">
                    {category.skills.length} Tools
                  </span>
                </div>

                {/* Clean, Spacious Skill Pills */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 bg-[#181426] hover:bg-[#221b38] border border-gray-800 hover:border-purple-500/50 rounded-xl px-3.5 py-2.5 transition-all duration-200"
                    >
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0"
                      />
                      <span className="text-xs sm:text-sm font-medium text-gray-200">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
