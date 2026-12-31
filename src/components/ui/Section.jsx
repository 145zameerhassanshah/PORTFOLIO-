export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="block wrap">
      <div className="eyebrow">{label}</div>
      <h2>
        {title}
        <span>.</span>
      </h2>
      {children}
    </section>
  );
}
