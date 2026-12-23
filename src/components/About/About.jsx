import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile(1)(1).png";

const About = () => {
  return (
    <section
      id="about"
      className="py-12 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans mt-16 md:mt-24 lg:mt-28"
    >
      <div className="max-w-5xl mx-auto flex flex-col-reverse lg:flex-row justify-between items-center gap-12">
        {/* ================= LEFT SIDE ================= */}
        <div className="lg:w-[60%] text-center lg:text-left">
          {/* Availability Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-purple-300 bg-purple-500/10 border border-purple-500/30 px-4 py-1.5 rounded-full mb-5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Available for Global Relocation &amp; Remote Roles
          </div>

          {/* Greeting & Name */}
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-300 mb-1 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            Zameer Hassan Shah
          </h2>

          {/* Dynamic Role Title */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-purple-400 leading-tight">
            <span className="text-white">I am a&nbsp;</span>
            <ReactTypingEffect
              text={[
                "Full-Stack Software Engineer",
                "Applied AI & ML Engineer",
                "Custom ERP & Backend Architect",
                "LLM & RAG Systems Developer",
              ]}
              speed={70}
              eraseSpeed={40}
              typingDelay={500}
              eraseDelay={1800}
              cursorRenderer={(cursor) => (
                <span className="text-purple-400">{cursor}</span>
              )}
            />
          </h3>

          {/* Executive Summary Paragraphs */}
          <p className="text-base sm:text-lg text-gray-300 mb-4 leading-relaxed">
            Full-Stack Software Engineer and Applied AI Developer with{" "}
            <strong className="text-white">
              3+ years of commercial experience
            </strong>{" "}
            architecting custom Enterprise Resource Planning (ERP) platforms,
            live GCC multi-service portals, and production-ready AI systems.
          </p>

          <p className="text-sm sm:text-base text-gray-400 mb-8 leading-relaxed">
            I take end-to-end engineering ownership—from relational and NoSQL
            database design,{" "}
            <span className="text-gray-200 font-medium">
              Laravel, Next.js, NestJS, and MERN
            </span>{" "}
            backend architecture, and{" "}
            <span className="text-gray-200 font-medium">
              Python, PyTorch, and FastAPI
            </span>{" "}
            AI/RAG pipelines to containerized{" "}
            <span className="text-gray-200 font-medium">
              Docker &amp; Linux VPS
            </span>{" "}
            deployments.
          </p>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-9 text-left">
            <div className="bg-[#110e1b]/90 border border-gray-800 rounded-xl p-3.5 sm:p-4">
              <p className="text-xl sm:text-2xl font-extrabold text-white">
                3+ Yrs
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Commercial Experience
              </p>
            </div>
            <div className="bg-[#110e1b]/90 border border-gray-800 rounded-xl p-3.5 sm:p-4">
              <p className="text-xl sm:text-2xl font-extrabold text-purple-400">
                12+
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                Production &amp; AI Systems
              </p>
            </div>
            <div className="bg-[#110e1b]/90 border border-gray-800 rounded-xl p-3.5 sm:p-4">
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                Full-Stack
              </p>
              <p className="text-xs text-gray-400 mt-0.5">
                ERP + Applied AI/ML
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="/Zameer_hassan_cv.pdf"
              download="Zameer_hassan_cv.pdf"
              className="inline-flex items-center justify-center text-white py-3.5 px-8 rounded-xl text-sm sm:text-base font-bold bg-gradient-to-r from-[#8245ec] to-[#a855f7] hover:opacity-95 shadow-lg shadow-purple-500/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              DOWNLOAD CV
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center text-white py-3.5 px-8 rounded-xl text-sm sm:text-base font-bold bg-[#110e1b] border border-gray-700 hover:border-purple-500/70 hover:bg-[#1e1830] transition-all duration-300 hover:-translate-y-0.5"
            >
              VIEW PROJECTS &rarr;
            </a>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="lg:w-[40%] flex justify-center lg:justify-end">
          <Tilt
            className="w-56 h-56 sm:w-72 sm:h-72 md:w-[22rem] md:h-[22rem] border-2 border-purple-500/60 rounded-full p-2 bg-[#110e1b]/80 shadow-[0_0_40px_rgba(130,69,236,0.35)]"
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            perspective={1000}
            scale={1.03}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Zameer Hassan Shah - Full-Stack Software & Applied AI Engineer"
              className="w-full h-full rounded-full object-cover"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
