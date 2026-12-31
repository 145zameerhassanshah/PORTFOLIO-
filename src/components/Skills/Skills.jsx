import Section from "../ui/Section";
export default function Skills({ groups }) {
  return (
    <Section id="skills" label="Toolkit" title="Technical skills">
      {groups.map((group) => (
        <div className="row" key={group.title}>
          <h3>{group.title}</h3>
          <div className="tags">
            {group.skills.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
