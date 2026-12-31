import { useRef, useEffect } from "react";
import { FiX, FiGithub, FiArrowUpRight } from "react-icons/fi";
export default function ProjectDialog({ project: p, close }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="body">
        <button aria-label="Close project" className="close" onClick={close}>
          <FiX />
        </button>
        <small>
          {p.category} · {p.timeline}
        </small>
        <h3 id="project-title">{p.title}</h3>
        <p>{p.description}</p>
        <h4>My contributions</h4>
        <ul>
          {p.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="tags">
          {p.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="actions">
          {p.github && (
            <a className="button" href={p.github}>
              <FiGithub />
              Source code
            </a>
          )}
          {p.webapp && (
            <a className="button primary" href={p.webapp}>
              Live project
              <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
