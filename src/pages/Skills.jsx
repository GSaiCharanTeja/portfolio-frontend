import {
  Code2,
  Globe,
  Server,
  Database,
  Terminal,
  Brain,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      "Java",
      "C",
      "Python (Beginner)",
      "C++",
    ],
  },

  {
    title: "Web Development",
    icon: Globe,
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
    ],
  },

  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Spring Boot",
      "Spring Security",
      "REST API",
      "JWT",
    ],
  },

  {
    title: "Databases",
    icon: Database,
    skills: [
      "MySQL",
      "PostgreSQL",
      "DBMS",
    ],
  },

  {
    title: "Tools & Platforms",
    icon: Terminal,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Eclipse",
      "Postman",
    ],
  },

  {
    title: "Core Computer Science",
    icon: Brain,
    skills: [
      "Data Structures",
      "Algorithms",
      "Object-Oriented Programming",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-page">

      <div className="section-label">
        02 — SKILLS
      </div>

      <h1 className="section-title">
        My <span className="gradient-text">Skills</span>
      </h1>

      <p className="skills-intro">
        Technologies, tools and computer science concepts I use
        to build projects, solve problems and continuously improve
        my development skills.
      </p>

      <div className="skills-grid">

        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <div
              className="skill-group"
              key={group.title}
            >

              <div className="skill-group-header">

                <div className="skill-icon">
                  <Icon size={22} />
                </div>

                <h2>{group.title}</h2>

              </div>

              <div className="skill-list">

                {group.skills.map((skill) => (
                  <div
                    className="skill-tag"
                    key={skill}
                  >
                    {skill}
                  </div>
                ))}

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Skills;