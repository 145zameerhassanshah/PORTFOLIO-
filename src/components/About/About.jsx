import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
export default function About({ profile: p }) {
  return (
    <section id="home" className="hero wrap">
      <div className="intro">
        <div className="status">
          <i />
          {p.availability}
        </div>
        <h1>
          {p.name.split(" ")[0]}
          <br />
          {p.name.split(" ").slice(1).join(" ")}
          <span>.</span>
        </h1>
        <p className="role">
          {p.role} <em>&amp;</em> {p.specialty}
        </p>
        <p className="summary">{p.intro}</p>
        <div className="actions">
          <a className="button primary" href="#work">
            View projects <FiArrowDownRight />
          </a>
          <a className="button" href={p.cv} download>
            <FiDownload />
            Download CV
          </a>
        </div>
      </div>
      <figure>
        <div className="portrait">
          <img src="/portrait.png" alt={p.name} width="288" height="288" />
        </div>
        <figcaption>
          <small>
            <FiMapPin />
            {p.location}
          </small>
          <div>
            <a href={p.github} aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={p.linkedin} aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={"mailto:" + p.email} aria-label="Email">
              <FiMail />
            </a>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
