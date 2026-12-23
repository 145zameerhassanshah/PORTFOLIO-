import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile(1)(1).png';

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[15vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10">

        {/* ================= LEFT SIDE ================= */}
        <div className="md:w-[55%] text-center md:text-left mt-8 md:mt-0">

          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Zameer Hassan Shah
          </h2>

          {/* Professional Identity */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-5 text-[#8245ec] leading-tight">
            <span className="text-white">
              I am a&nbsp;
            </span>

            <ReactTypingEffect
              text={[
                'Full-Stack Software Engineer',
                'Applied AI & ML Engineer',
                'Custom ERP & Backend Architect',
                'LLM & RAG Systems Developer',
              ]}
              speed={70}
              eraseSpeed={40}
              typingDelay={500}
              eraseDelay={1800}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>

          {/* About Me - Commercial & Technical Ownership */}
          <p className="text-base sm:text-lg md:text-lg text-gray-300 mb-5 mt-6 leading-relaxed">
            I am a <strong className="text-white">Full-Stack Software Engineer</strong> and{' '}
            <strong className="text-white">Applied AI Developer</strong> with{' '}
            <strong className="text-white">3+ years of commercial experience</strong> architecting
            custom Enterprise Resource Planning (ERP) platforms, live GCC multi-service portals,
            and production-ready AI systems.
          </p>

          {/* Tech Stack & Production Delivery */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-5 leading-relaxed">
            I take end-to-end engineering ownership—from relational and NoSQL database design,{' '}
            <span className="text-gray-200">Laravel, Next.js, NestJS, and MERN</span> backend
            architecture, and <span className="text-gray-200">Python, PyTorch, and FastAPI</span>{' '}
            machine learning pipelines to containerized{' '}
            <span className="text-gray-200">Docker &amp; Linux VPS</span> deployments.
          </p>

          {/* AI Research & Impact Direction */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 leading-relaxed">
            My work bridges scalable enterprise software with reliable AI—building{' '}
            <span className="text-gray-200">Retrieval-Augmented Generation (RAG)</span> engines,
            structured-output LLM workflows, and medical computer vision models designed for
            measurable real-world impact.
          </p>

          {/* ================= BUTTONS ================= */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

            {/* CV */}
            <a
              href="/Zameer_Hassan_Shah_CV.pdf"
              download="Zameer_Hassan_Shah_CV.pdf"
              className="inline-block text-white py-3 px-8 rounded-full text-base sm:text-lg font-bold transition duration-300 transform hover:scale-105"
              style={{
                background: 'linear-gradient(90deg, #8245ec, #a855f7)',
                boxShadow:
                  '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 30px #8245ec',
              }}
            >
              DOWNLOAD CV
            </a>

            {/* Projects */}
            <a
              href="#projects"
              className="inline-block text-white py-3 px-8 rounded-full text-base sm:text-lg font-bold border border-[#8245ec] transition duration-300 hover:bg-[#8245ec]/20 hover:scale-105"
            >
              VIEW PROJECTS
            </a>

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="md:w-[45%] flex justify-center md:justify-end">

          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[25rem] md:h-[25rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >

            <img
              src={profileImage}
              alt="Zameer Hassan Shah - Full-Stack Software & Applied AI Engineer"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />

          </Tilt>

        </div>

      </div>
    </section>
  );
};

export default About;
