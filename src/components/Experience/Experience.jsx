import Section from "../ui/Section";
export default function Experience({ jobs }) {
  return (
    <Section id="experience" label="Career" title="Professional experience">
      {jobs.map((job) => (
        <div className="row" key={job.id}>
          <small>{job.date}</small>
          <div>
            <h3>{job.role}</h3>
            <strong>{job.company}</strong>
            <ul className="contributions">
              {job.contributions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="tags">
              {job.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </Section>
  );
}
