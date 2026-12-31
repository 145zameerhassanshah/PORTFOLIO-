export default function About({ profile: p }) {
  return (
    <section id="home" className="wrap editorial-intro">
      <div className="profile-heading">
        <img src="/portrait.png" alt={p.name} width="96" height="96" />
        <div><h1>{p.name}</h1><p>{p.role} &amp; {p.specialty}</p></div>
      </div>
      <div className="profile-details">
        <p className="profile-statement">{p.intro}</p>
        <div className="profile-meta"><p>{p.location}</p><p>{p.availability}</p></div>
        <div className="profile-links">
          <a href={p.cv} download>Résumé ↗</a>
          <a href={p.github}>GitHub ↗</a>
          <a href={p.linkedin}>LinkedIn ↗</a>
          <a href={"mailto:" + p.email}>Email ↗</a>
        </div>
      </div>
    </section>
  );
}
