import {
  ExternalLink,
  Mail,
  FileText,
  Code2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

const links = [
  {
    title: "GitHub",
    description: "My projects, source code and development work.",
    url: "https://github.com/GSaiCharanTeja",
    icon: <FaGithub />,
    label: "View GitHub",
  },
  {
    title: "LinkedIn",
    description: "My professional profile, experience and career journey.",
    url: "https://www.linkedin.com/in/gavidisaicharanteja",
    icon: <FaLinkedinIn />,
    label: "View LinkedIn",
  },
  {
    title: "Email",
    description: "Contact me for opportunities, collaborations or projects.",
    url: "mailto:gavidisaicharanteja@gmail.com",
    icon: <Mail />,
    label: "Send Email",
  },
  {
    title: "Resume",
    description: "View my latest resume and professional background.",
    url: "/resume/Sai_Charan_Teja_Resume.pdf",
    icon: <FileText />,
    label: "View Resume",
  },
  {
    title: "LeetCode",
    description: "My coding practice and problem-solving journey.",
    url: "https://leetcode.com/u/kl_2400032120/",
    icon: <Code2 />,
    label: "View LeetCode",
  },
  {
    title: "CodeChef",
    description: "Competitive programming and coding practice.",
    url: "https://www.codechef.com/users/kl2400032120",
    icon: <Code2 />,
    label: "View CodeChef",
  },
];

function Links() {
  return (
    <section className="links-page">

      <div className="section-label">
        05 — PROFESSIONAL LINKS
      </div>

      <h1 className="section-title">
        Find Me <span className="gradient-text">Online</span>
      </h1>

      <p className="links-intro">
        Explore my professional profiles, projects, resume and
        coding journey across different platforms.
      </p>

      <div className="links-grid">

        {links.map((link) => (
          <a
            href={link.url}
            key={link.title}
            className="professional-link"
            target={link.url.startsWith("http") ? "_blank" : undefined}
            rel={
              link.url.startsWith("http")
                ? "noreferrer"
                : undefined
            }
          >

            <div className="professional-icon">
              {link.icon}
            </div>

            <div className="professional-info">

              <h2>{link.title}</h2>

              <p>{link.description}</p>

              <span>
                {link.label}
              </span>

            </div>

            <ExternalLink
              className="professional-arrow"
              size={19}
            />

          </a>
        ))}

      </div>

    </section>
  );
}

export default Links;