import {
  ExternalLink,
  ArrowUpRight,
  FolderGit2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
  if (!project) {
    return null;
  }

  return (
    <article className="project-card">

      {/* Project Image */}
      {project.image && (
        <div className="project-image-wrapper">
          <img
            src={project.image}
            alt={`${project.title} project`}
            className="project-image"
          />
        </div>
      )}

      <div className="project-card-content">

        {/* Header */}
        <div className="project-card-header">

          <div className="project-folder">
            <FolderGit2 size={22} />
          </div>

          <a
            href={project.links?.github || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="project-github"
            aria-label={`${project.title} GitHub repository`}
          >
            <FaGithub size={22} />
          </a>

        </div>

        {/* Project Title */}
        <h2 className="project-title">
          {project.title}
        </h2>

        {/* Description */}
        <p className="project-description">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="project-technologies">

          {project.technologies?.map((technology) => (
            <span
              key={technology}
              className="technology-tag"
            >
              {technology}
            </span>
          ))}

        </div>

        {/* Buttons */}
        <div className="project-links">

          <a
            href={project.links?.github || "#"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub size={17} />
            GitHub
            <ArrowUpRight size={15} />
          </a>

          <a
            href={project.links?.demo || "#"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>

        </div>

      </div>

    </article>
  );
}

export default ProjectCard;