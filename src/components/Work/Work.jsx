import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = [
    "All",
    "Applied AI & ML",
    "ERP & Enterprise",
    "Full-Stack Web",
  ];

  const getCategory = (project) => {
    const text = `${project.title} ${project.tags.join(" ")}`.toLowerCase();
    if (
      text.includes("pytorch") ||
      text.includes("rag") ||
      text.includes("scikit-learn") ||
      text.includes("opencv") ||
      text.includes("medical computer vision") ||
      text.includes("openai")
    ) {
      return "Applied AI & ML";
    }
    if (
      text.includes("erp") ||
      text.includes("invoicing") ||
      text.includes("admin panel") ||
      text.includes("rbac")
    ) {
      return "ERP & Enterprise";
    }
    return "Full-Stack Web";
  };

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => getCategory(project) === activeFilter);

  return (
    <section
      id="work"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans relative"
    >
      {/* Editorial Section Header */}
      <div className="mb-12">
        <span className="text-xs font-bold tracking-widest uppercase text-purple-400 bg-purple-500/10 border border-purple-500/30 px-4 py-1.5 rounded-full">
          Project Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
          Products, not just pixels.
        </h2>
        <p className="text-gray-400 mt-4 max-w-3xl text-base sm:text-lg leading-relaxed">
          A curated showcase of production ERP systems, live GCC commercial
          portals, and applied AI/RAG architectures—highlighting system
          capabilities, engineering ownership, and measurable outcomes.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mt-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === category
                  ? "bg-gradient-to-r from-[#8245ec] to-[#a855f7] text-white shadow-lg shadow-purple-500/30"
                  : "bg-[#110e1b] text-gray-400 border border-gray-800 hover:border-purple-500/50 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Stacked Full-Width Case-Study Cards */}
      <div className="flex flex-col gap-10">
        {filteredProjects.map((project, index) => {
          const caseNumber = String(index + 1).padStart(2, "0");
          const hasLiveUrl = Boolean(project.webapp && project.webapp.trim());
          const hasGithubUrl = Boolean(project.github && project.github.trim());

          return (
            <article
              key={project.id}
              className="group bg-[#110e1b]/90 border border-gray-800 hover:border-purple-500/60 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/15"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Left Column: Detailed Case-Study Content */}
                <div className="flex-1 w-full">
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider mb-3">
                    <span className="text-purple-400">
                      Case study / {caseNumber}
                    </span>
                    {project.timeline && (
                      <>
                        <span className="text-gray-600">•</span>
                        <span className="text-gray-400">{project.timeline}</span>
                      </>
                    )}
                    <span className="text-gray-600">•</span>
                    <span className="text-gray-300 bg-gray-800/80 px-2.5 py-0.5 rounded-md">
                      {getCategory(project)}
                    </span>
                  </div>

                  {/* Project Title & Subtitle */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <h4 className="text-base sm:text-lg font-medium text-purple-300/90 mt-1 mb-4">
                      {project.subtitle}
                    </h4>
                  )}

                  {/* Overview Description */}
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Features Bullet List */}
                  {project.features && project.features.length > 0 && (
                    <div className="mb-6">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                        Key Features &amp; Engineering Deliverables
                      </h5>
                      <ul className="space-y-2">
                        {project.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed"
                          >
                            <span className="text-purple-400 font-bold mt-0.5">
                              ▹
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6 pt-4 border-t border-gray-800/80">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-[#1e1830] text-purple-300 border border-purple-500/25 text-xs font-medium rounded-lg px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Repository & Live Deployment Links */}
                  <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
                    {hasGithubUrl ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/90 hover:bg-gray-700 text-white border border-gray-700 transition-colors"
                      >
                        <span>View Repository</span>
                        <span>&nearr;</span>
                      </a>
                    ) : (
                      <span className="text-gray-500 text-xs">
                        Repository link not provided
                      </span>
                    )}

                    {hasLiveUrl ? (
                      <a
                        href={project.webapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8245ec] to-[#a855f7] hover:opacity-90 text-white shadow-md shadow-purple-500/25 transition-opacity"
                      >
                        <span>View Live Project</span>
                        <span>&nearr;</span>
                      </a>
                    ) : (
                      <span className="text-gray-500 text-xs">
                        Local / Research Environment
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Column: Clean Visual Preview Card */}
                <div className="w-full lg:w-[320px] xl:w-[360px] shrink-0">
                  <div className="relative rounded-xl overflow-hidden bg-gray-950 border border-gray-800 group-hover:border-purple-500/40 transition-colors">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-52 sm:h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    {hasLiveUrl && (
                      <span className="absolute top-3 right-3 flex items-center gap-1.5 bg-emerald-950/90 backdrop-blur-md text-emerald-300 border border-emerald-500/40 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Live Production
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Work;
