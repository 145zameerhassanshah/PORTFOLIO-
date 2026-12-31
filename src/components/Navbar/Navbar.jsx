import { useState, useEffect, useRef } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
const links = {
  about: "About",
  work: "Projects",
  experience: "Experience",
  skills: "Skills",
  education: "Education",
};
export default function Navbar() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("about"),
    toggle = useRef(null);
  useEffect(() => {
    const scroll = () =>
      setActive(
        Object.keys(links)
          .filter(
            (id) =>
              document.getElementById(id).getBoundingClientRect().top <= 150,
          )
          .pop() || "about",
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
        <a href="#about" className="brand" onClick={() => setOpen(false)}>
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
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let’s talk <FiArrowUpRight />
        </a>
      </div>
    </header>
  );
}
