import { useParams, Link } from "react-router-dom";
import { projects } from "../../data/projects.js";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);
  if (!project) return <p>Project not found.</p>;

  return (
    <article style={{ maxWidth: 600, margin: "0 auto", padding: "1rem" }}>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/work">&larr; Back to Work</Link>
      </nav>
      <header>
        <h1>{project.title}</h1>
        <p><strong>Category:</strong> {project.category}</p>
      </header>
      <section>
        <h2>Summary</h2>
        <p>{project.oneLiner}</p>
      </section>
      <section>
        <h2>Problem</h2>
        <p>{project.problem}</p>
      </section>
      <section>
        <h2>Approach</h2>
        {Array.isArray(project.approach) ? (
          <ul>
            {project.approach.map((item, idx) => <li key={idx}>{item}</li>)}
          </ul>
        ) : (
          <p>{project.approach}</p>
        )}
      </section>
      <section>
        <h2>Tech Stack</h2>
        {Array.isArray(project.tech) ? (
          <ul>
            {project.tech.map((tech, idx) => <li key={idx}>{tech}</li>)}
          </ul>
        ) : (
          <p>{project.tech}</p>
        )}
      </section>
      <section>
        <h2>Outcome</h2>
        <p>{project.outcome}</p>
      </section>

      <div className="page-cta">
        <Link to="/work">View more projects →</Link>
        <span style={{ margin: "0 1rem", opacity: 0.4 }}>·</span>
        <Link to="/contact">Let's work together →</Link>
      </div>
    </article>
  );
}
