import { FiMail, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
export default function Contact({ profile: p }) {
  return (
    <section id="contact" className="wrap block">
      <div className="eyebrow">Contact</div>
      <h2>
        Let’s work together<span>.</span>
      </h2>
      <p>
        Based in {p.location}. {p.availability}.
      </p>
      <div className="actions">
        <a className="button primary" href={"mailto:" + p.email}>
          <FiMail />
          {p.email}
        </a>
        <a
          className="button"
          href={"https://wa.me/" + p.phone.replace(/\D/g, "")}
        >
          <FaWhatsapp />
          WhatsApp
        </a>
        <a className="button" href={p.linkedin}>
          <FiLinkedin />
          LinkedIn
        </a>
        <a className="button" href={p.github}>
          <FiGithub />
          GitHub
        </a>
      </div>
    </section>
  );
}
