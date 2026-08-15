import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section className="section">

      <div className="section-label">
        03 — PROJECTS
      </div>

      <h1 className="section-title">
        My <span className="gradient-text">Projects</span>
      </h1>

      <p className="projects-intro">
        A collection of projects I have built while
        learning, experimenting and solving real-world
        problems.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

    </section>
  );
}

export default Projects;