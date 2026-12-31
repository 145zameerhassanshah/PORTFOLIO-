import { useState } from "react";
import { FiArrowRight, FiChevronDown, FiChevronUp } from "react-icons/fi";
import Section from "../ui/Section";
import ProjectDialog from "./ProjectDialog";
const previews = { 0: "/fetal-concept.webp", 2: "/ordexo-concept.webp" };
export default function Work({ projects }) {
  const [filter, select] = useState("All"),
    [more, expand] = useState(false),
    [current, show] = useState(null);
  const visible =
    filter === "All"
      ? projects.filter((_, i) => more || i < 4)
      : projects.filter((item) => item.category === filter);
  return (
    <Section id="work" label="Portfolio" title="Selected projects">
      <div className="filters">
        {["All", ...new Set(projects.map((item) => item.category))].map(
          (name) => (
            <button
              key={name}
              aria-pressed={filter === name}
              onClick={() => {
                select(name);
                expand(name === "All");
              }}
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div className="grid">
        {visible.map((p) => (
          <article key={p.id}>
            {previews[p.id] && (
              <figure>
                <img src={previews[p.id]} width="539" height="272" alt="" />
                <figcaption>UI concept</figcaption>
              </figure>
            )}
            <div className="body">

              <h3>
                <button onClick={() => show(p)}>
                  {p.title}
                  <FiArrowRight />
                </button>
              </h3>
              <p>{p.subtitle}</p>
              <small>{p.category} · {p.timeline}</small>
              <div className="tags">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      {filter === "All" && projects.length > 4 && (
        <button
          className="button more"
          onClick={() => {
            if (more) document.getElementById("work").scrollIntoView();
            expand(!more);
          }}
        >
          {more ? (
            <>
              Show fewer <FiChevronUp />
            </>
          ) : (
            <>
              All {projects.length} projects <FiChevronDown />
            </>
          )}
        </button>
      )}
      {current && <ProjectDialog project={current} close={() => show(null)} />}
    </Section>
  );
}
