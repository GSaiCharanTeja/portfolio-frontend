import {
  Briefcase,
  Calendar,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    company: "CivicConnect",
    role: "Full Stack Developer",
    type: "Project Experience",
    duration: "Project Experience",

    description:
      "Worked on CivicConnect, a full-stack web application focused on providing a platform for managing and accessing civic information.",

    responsibilities: [
      "Developed frontend features using React.js.",
      "Worked with backend REST APIs using Spring Boot.",
      "Integrated frontend and backend components.",
      "Worked with PostgreSQL for application data.",
      "Implemented and tested application functionality.",
    ],

    technologies: [
      "React.js",
      "Spring Boot",
      "PostgreSQL",
      "REST API",
    ],
  },

  {
    id: 2,
    company: "DITS Company India Pvt. Ltd.",
    role: "Software Development Intern",
    type: "Internship",
    duration: "1 June 2026 – 15 July 2026",

    description:
      "Completed a software development internship at DITS Company India Pvt. Ltd., gaining practical experience in Java technologies and software development workflows.",

    responsibilities: [
      "Worked on software development tasks during the internship.",
      "Applied programming and problem-solving skills to assigned tasks.",
      "Worked with Java technologies and development tools.",
      "Worked on assigned project requirements.",
      "Gained practical understanding of software development workflows.",
    ],

    technologies: [
      "Java",
      "Git",
      "Programming",
      "Software Development",
    ],
  },
];

function Experience() {
  return (
    <section className="page-section">

      {/* Section Label */}
      <div className="section-label">
        04 — EXPERIENCE
      </div>

      {/* Title */}
      <h1 className="section-title">
        My <span className="gradient-text">Experience</span>
      </h1>

      {/* Introduction */}
      <p className="experience-intro">
        My practical experience through software development projects
        and industry exposure.
      </p>

      {/* Timeline */}
      <div className="experience-timeline">

        {experiences.map((experience, index) => (
          <div
            className="experience-item"
            key={experience.id}
          >

            {/* Timeline Marker */}
            <div className="timeline-marker">

              <div className="timeline-dot">
                <Briefcase size={18} />
              </div>

              {index !== experiences.length - 1 && (
                <div className="timeline-line" />
              )}

            </div>

            {/* Experience Card */}
            <div className="experience-card">

              {/* Header */}
              <div className="experience-header">

                <div>
                  <span className="experience-type">
                    {experience.type}
                  </span>

                  <h2>
                    {experience.role}
                  </h2>

                  <h3>
                    {experience.company}
                  </h3>
                </div>

                <div className="experience-duration">
                  <Calendar size={16} />
                  {experience.duration}
                </div>

              </div>

              {/* Description */}
              <p className="experience-description">
                {experience.description}
              </p>

              {/* Responsibilities */}
              <div className="experience-responsibilities">

                <h4>
                  What I worked on
                </h4>

                <ul>
                  {experience.responsibilities.map(
                    (responsibility) => (
                      <li key={responsibility}>
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>

              </div>

              {/* Technologies */}
              <div className="experience-technologies">

                {experience.technologies.map(
                  (technology) => (
                    <span
                      key={technology}
                      className="experience-tag"
                    >
                      {technology}
                    </span>
                  )
                )}

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Experience;