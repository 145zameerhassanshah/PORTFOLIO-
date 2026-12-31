import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Work from "./components/Work/Work";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import { portfolio } from "./constants";

export default function App({ data = portfolio }) {
  const { profile, projects, skills, experience, education } = data;
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar cv={profile.cv} />
      <main id="main">
        <About profile={profile} />
        <Work projects={projects} />
        <section className="wrap bio" id="about">
          <h2 className="eyebrow">About me</h2>
          <div>
            <p>{profile.intro}</p>
            {profile.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>
        <Experience jobs={experience} />
        <Skills groups={skills} />
        <Education schools={education} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
