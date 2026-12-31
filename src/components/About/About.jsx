import {
  FiArrowDownRight,
  FiDownload,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import {
  SiReact,
  SiPython,
  SiDocker,
  SiTypescript,
  SiNextdotjs,
  SiLaravel,
  SiNodedotjs,
  SiPytorch,
} from "react-icons/si";
const stack = [
  ["React", SiReact],
  ["Next.js", SiNextdotjs],
  ["TypeScript", SiTypescript],
  ["Laravel", SiLaravel],
  ["Node.js", SiNodedotjs],
  ["Python", SiPython],
  ["PyTorch", SiPytorch],
  ["Docker", SiDocker],
];
export default function About({ profile: p }) {
  return (
    <section id="home">
      <div className="wrap hero">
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
            {p.role} <span>&amp; {p.specialty}</span>
          </p>
          <p className="focus-line">
            Enterprise software · AI · ERP &amp; SaaS
          </p>
          <p className="summary">{p.intro}</p>
          <div className="actions">
            <a className="button primary" href="#work">
              View projects <FiArrowDownRight />
            </a>
            <a href={p.cv} download className="button">
              <FiDownload /> Download CV
            </a>
          </div>
          <div className="social">
            <a href={p.github} aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={p.linkedin} aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <a href={"mailto:" + p.email} aria-label="Email">
              <FiMail />
            </a>
            <small>
              <FiMapPin />
              {p.location}
            </small>
          </div>
        </div>
        <div className="orbit">
          <div className="ring">
            <img src="/portrait.png" alt={p.name} width="288" height="288" />
          </div>
          <div className="satellites" aria-hidden="true">
            <b>
              <SiReact />
            </b>
            <b>
              <SiPython />
            </b>
            <b>
              <SiTypescript />
            </b>
          </div>
        </div>
      </div>
      <div className="stack">
        <div className="wrap">
          {stack.map(([name, Icon]) => (
            <span key={name}>
              <Icon aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
