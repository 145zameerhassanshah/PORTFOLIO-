import Section from "../ui/Section";
export default function Skills({ groups }) {
  return (
    <Section id="skills" label="Technical skills" title="Engineering expertise">
      {groups.map((group) => (
        <div className="row" key={group.title}>
          <h3>{group.title}</h3>
          <div>
            <p className="example">{group.example}</p>
            <div className="tags">
              {group.skills.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </Section>
  );
}
