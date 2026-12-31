import Section from "../ui/Section";
export default function Experience({ jobs }) {
  return (
    <Section id="experience" label="Career" title="Experience">
      {jobs.map((job) => (
        <div className="row" key={job.id}>
          <small>{job.date}</small>
          <div>
            <h3>{job.role}</h3>
            <strong>{job.company}</strong>
            <p>{job.desc}</p>
          </div>
        </div>
      ))}
    </Section>
  );
}
