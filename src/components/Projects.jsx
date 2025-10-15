import "./styles/Projects.css";

export default function Projects() {
  const projects = [
    { title: "Cashier System", desc: "A POS system built using VB.NET and SQL." },
    { title: "Money Manager", desc: "A finance tracker using PHP and MySQL." },
    { title: "Admisync", desc: "An admission monitoring web system using React and Node." }
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
