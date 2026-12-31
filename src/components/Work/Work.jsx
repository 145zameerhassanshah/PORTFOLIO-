import { useState } from "react";
import Section from "../ui/Section";
import ProjectDialog from "./ProjectDialog";
export default function Work({ projects }) {
  const [current, show] = useState(null);
  return (
    <Section id="work" label="Engineering portfolio" title="Selected work">
      <div className="project-index">
        {projects.map((p, i) => (
          <article className="project-entry" key={p.id}>
            <span className="project-number">{String(i + 1).padStart(2, "0")}</span>
            <div className="project-description">
              <small>{p.category} / {p.timeline}</small>
              <h3><button onClick={() => show(p)}>{p.title} <span aria-hidden="true">↗</span></button></h3>
              <p>{p.subtitle}</p>
              <small className="project-tech">{p.tags.join(" · ")}</small>
            </div>
          </article>
        ))}
      </div>
      {current && <ProjectDialog project={current} close={() => show(null)} />}
    </Section>
  );
}
