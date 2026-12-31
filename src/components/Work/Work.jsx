import { useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiChevronUp } from "react-icons/fi";
import Section from "../ui/Section";
import ProjectDialog from "./ProjectDialog";

export default function Work({ projects }) {
  const [filter, select] = useState("Featured"),
    [current, show] = useState(null);
  const visible =
    filter === "Featured"
      ? projects.slice(0, 3)
      : filter === "All"
        ? projects
        : projects.filter((item) => item.category === filter);
  return (
    <Section id="work" label="Portfolio" title="Selected projects">
      <div className="filters">
        {[
          "Featured",
          "All",
          ...new Set(projects.map((item) => item.category)),
        ].map((name) => (
          <button
            key={name}
            aria-pressed={filter === name}
            onClick={() => {
              select(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid">
        {visible.map((p) => (
          <article key={p.id}>
            <div className="body">
              <small>
                {p.category} · {p.timeline}
              </small>
              <h3>
                <button onClick={() => show(p)}>
                  {p.title}
                  <FiArrowUpRight />
                </button>
              </h3>
              <p>{p.subtitle}</p>
            </div>
          </article>
        ))}
      </div>
      {["All", "Featured"].includes(filter) && projects.length > 3 && (
        <button
          className="button more"
          onClick={() => {
            if (filter === "All")
              document.getElementById("work").scrollIntoView();
            select(filter === "All" ? "Featured" : "All");
          }}
        >
          {filter === "All" ? (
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
