import { ExternalLink, FolderGit2 } from "lucide-react";

const projects = [
  {
  id: 1,
  title: "Personal Portfolio",

  image: "/projects/portfolio.png",

  description:
    "A modern and responsive portfolio website showcasing my projects, technical skills, experience, and development journey with an interactive and clean user interface.",

  technologies: [
    "React.js",
    "Vite",
    "JavaScript",
    "CSS3",
    "Lucide React",
    "Vercel",
  ],

  links: {
    github:
      "https://github.com/GSaiCharanTeja/Portfolio-frontend",

    demo:
      "https://portfolio-frontend-4hkb.onrender.com/",
  },
},
  {
    id: 2,
    title: "CivicConnect",

    image: "/projects/civic.png",

    description:
      "A full-stack civic platform developed to provide users with a modern way to access and manage civic information.",

    technologies: [
      "React.js",
      "Spring Boot",
      "PostgreSQL",
      "REST API",
    ],

    links: {
      github:
        "https://github.com/GSaiCharanTeja/FULLSTACK-FRONTEND",

      demo:
        "https://fullstack-frontend-djv7.vercel.app/",
    },
  },
  {
    id: 3,
    title: "Task Management System",

    // No image yet — placeholder will be displayed
    image: "/projects/ts.png",

    description:
      "A modern task management application with JWT authentication, protected dashboard, and complete task CRUD operations integrated with a Spring Boot backend.",

    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Axios",
      "React Router",
      "Spring Boot",
    ],

    links: {
      github:
        "https://github.com/GSaiCharanTeja/AssignmentFrontend",

      demo:
        "https://assignment-frontend-beryl.vercel.app/",
    },
  },
  {
    id: 4,
    title: "Student Management System",

    image: "/projects/sts.png",

    description:
      "A backend application for managing student information using Spring Boot, Spring Security, JWT authentication and PostgreSQL.",

    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "REST API",
    ],

    links: {
      github:
        "https://github.com/GSaiCharanTeja/StudentManagementSystem",

      demo:
        "https://studentmanagementsystem-skoy.onrender.com",
    },
  },

];

function Projects() {
  return (
    <section>

      {/* Section heading */}
      <div className="section-label">
        03 — PROJECTS
      </div>

      <h1 className="section-title">
        Featured{" "}
        <span className="gradient-text">
          Projects
        </span>
      </h1>

      <p className="projects-intro">
        A selection of projects I have built while developing
        my skills in full-stack development, backend engineering
        and database management.
      </p>

      {/* Projects */}
      <div className="projects-grid">

        {projects.map((project) => (
          <div
            className="project-card"
            key={project.id}
          >

            {/* =========================
                PROJECT SCREENSHOT
            ========================== */}

            <div className="project-image-wrapper">

              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-image"
                />
              ) : (
                <div className="project-image-placeholder">

                  <FolderGit2 size={45} />

                  <span>
                    Project Preview
                  </span>

                </div>
              )}

              <div className="project-number">
                {String(project.id).padStart(2, "0")}
              </div>

            </div>

            {/* =========================
                PROJECT DETAILS
            ========================== */}

            <div className="project-content">

              <h2>
                {project.title}
              </h2>

              <p>
                {project.description}
              </p>

              {/* Technologies */}

              <div className="project-technologies">

                {project.technologies.map(
                  (technology) => (
                    <span
                      className="project-tech"
                      key={technology}
                    >
                      {technology}
                    </span>
                  )
                )}

              </div>

              {/* =========================
                  PROJECT LINKS
              ========================== */}

              <div className="project-links">

                {/* GitHub */}

                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button"
                >
                  GitHub
                </a>

                {/* Live Demo */}

                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button primary"
                >
                  <ExternalLink size={17} />

                  Live Demo
                </a>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;