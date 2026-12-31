import { FiArrowRight, FiMapPin } from "react-icons/fi";

export default function About({ profile }) {
  return (
    <section id="home" className="wrap hero">
      <div className="identity">
        <img src="/portrait.png" width="124" height="124" alt="" />
        <div>
          <strong>{profile.name}</strong>
          <p><FiMapPin aria-hidden="true" /> {profile.location}</p>
        </div>
      </div>
      <div className="headline">
        <h1>AI &amp; Full-Stack<br />Engineer<span>.</span></h1>
        <div>
          <p>I build healthcare software, ERP systems and computer vision tools.</p>
          <a href="#contact">Get in touch <FiArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
