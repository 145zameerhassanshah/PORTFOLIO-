import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-purple-400 bg-purple-500/10 border border-purple-500/30 px-4 py-1.5 rounded-full">
            Career Timeline
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
            Commercial &amp; AI Experience.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl text-base sm:text-lg leading-relaxed">
            3+ years of progressive engineering ownership across full-stack
            enterprise platforms, custom ERP systems, and production machine
            learning pipelines.
          </p>
        </div>

        {/* Clean Left-Aligned Full-Width Timeline */}
        <div className="relative border-l-2 border-purple-500/30 ml-4 sm:ml-6 space-y-10">
          {experiences.map((experience) => {
            // Split paragraph into crisp sentences for scannable bullets
            const highlights = experience.desc
              .split(". ")
              .map((s) => s.trim().replace(/\.$/, ""))
              .filter(Boolean);

            return (
              <div key={experience.id} className="relative pl-8 sm:pl-12 group">
                {/* Timeline Node Dot */}
                <span className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-[#08070f] border-2 border-purple-500 group-hover:bg-purple-500 group-hover:scale-125 transition-all duration-300 shadow-[0_0_12px_rgba(130,69,236,0.6)]"></span>

                {/* Full-Width Role Card */}
                <div className="bg-[#110e1b]/90 border border-gray-800 group-hover:border-purple-500/60 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/15">
                  {/* Top Row: Logo + Role/Company + Date Badge */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-gray-800/80">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white p-1 overflow-hidden shrink-0 shadow-md">
                        <img
                          src={experience.img}
                          alt={experience.company}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-400 transition-colors">
                          {experience.role}
                        </h3>
                        <p className="text-sm sm:text-base font-medium text-purple-300 mt-0.5">
                          {experience.company}
                        </p>
                      </div>
                    </div>

                    {/* Date Badge */}
                    <span className="self-start md:self-center shrink-0 text-xs sm:text-sm font-semibold text-gray-300 bg-gray-900 border border-gray-700/80 px-3.5 py-1.5 rounded-full">
                      {experience.date}
                    </span>
                  </div>

                  {/* Bulleted Key Achievements */}
                  <ul className="mt-5 space-y-2.5">
                    {highlights.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-gray-300 text-sm sm:text-base leading-relaxed"
                      >
                        <span className="text-purple-400 font-bold mt-0.5">
                          ▹
                        </span>
                        <span>{point}.</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies Used */}
                  <div className="mt-6 pt-4 border-t border-gray-800/80 flex flex-wrap gap-2">
                    {experience.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-[#1e1830] text-purple-300 border border-purple-500/25 text-xs font-medium rounded-lg px-3 py-1"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
