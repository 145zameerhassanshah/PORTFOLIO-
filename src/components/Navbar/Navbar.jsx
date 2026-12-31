import { useState, useEffect, useRef } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { portfolio } from "../../constants";

const links = {
  home: "Home",
  about: "About",
  skills: "Skills",
  work: "Projects",
  experience: "Experience",
  education: "Education",
  contact: "Contact",
};
export default function Navbar({ cv = portfolio.profile.cv }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home"),
    toggle = useRef(null);
  useEffect(() => {
    const scroll = () =>
      setActive(
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 ? "contact" : Object.keys(links)
          .filter(
            (id) =>
              document.getElementById(id)?.getBoundingClientRect().top <= 150,
          )
          .pop() || "home",
      );
    const close = (e) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current.focus();
      }
    };
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", close);
    scroll();
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span>&lt;/&gt;</span> Zameer<span>.</span>
        </a>
        <button
          className="menu"
          ref={toggle}
          aria-label="Toggle navigation"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""}>
          {Object.entries(links).map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
        <a
          className="button compact"
          href={cv} download
          onClick={() => setOpen(false)}
        >
          Download CV <FiDownload />
        </a>
      </div>
    </header>
  );
}
