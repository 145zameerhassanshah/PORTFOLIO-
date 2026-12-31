import Section from "../ui/Section";
export default function Education({ schools }) {
  return (
    <Section id="education" label="Background" title="Education">
      {schools.map((s) => (
        <div className="row" key={s.id}>
          <small>{s.date}</small>
          <div>
            <h3>{s.degree}</h3>
            <p>{s.school}</p>
          </div>
        </div>
      ))}
    </Section>
  );
}
