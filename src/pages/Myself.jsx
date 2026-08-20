import {
  MapPin,
  GraduationCap,
  Calendar,
  Mail,
  Download,
  ArrowDown,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

function Myself() {
  const scrollToSkills = () => {
    document.getElementById("skills")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section id="myself" className="myself-section">

      {/* =========================
          ANIMATED LIQUID BACKGROUND
      ========================== */}

      <div className="liquid-background">
        <div className="liquid-orb orb-1"></div>
        <div className="liquid-orb orb-2"></div>
        <div className="liquid-orb orb-3"></div>

        <div className="liquid-wave wave-1"></div>
        <div className="liquid-wave wave-2"></div>
        <div className="liquid-wave wave-3"></div>

        <div className="background-grid"></div>
      </div>


      {/* =========================
          HERO
      ========================== */}

      <div className="hero-container">

        {/* LEFT SIDE */}

        <div className="hero-left">

          <div className="hero-badge">
            👋 Hello, I'm
          </div>


          <h1 className="hero-title">
            SAI
            <br />
            CHARAN
            <br />
            TEJA
            <br />
            <span>GAVIDI</span>
          </h1>


          <div className="hero-role">
            <span>SOFTWARE ENGINEER</span>
            <b>|</b>
            <span>JAVA DEVELOPER</span>
          </div>


          <div className="hero-line"></div>


          <p className="hero-description">
            I am a B.Tech Computer Science student passionate about
            software development, problem solving and building
            real-world applications. I continuously learn new
            technologies and turn ideas into practical solutions.
          </p>


          {/* INFORMATION */}

          <div className="hero-info">

            <div>
              <MapPin size={16} />
              <span>India</span>
            </div>

            <div>
              <GraduationCap size={16} />
              <span>B.Tech Computer Science</span>
            </div>

            <div>
              <Calendar size={16} />
              <span>2024 — 2028</span>
            </div>

          </div>


          {/* BUTTONS */}

          <div className="hero-buttons">

            <button
              className="hero-primary-button"
              onClick={scrollToSkills}
            >
              Explore My Portfolio
              <ArrowDown size={17} />
            </button>


            <a
              href="/resume/SoftwareEngineer_SaiCharanTejaGavidi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-secondary-button"
            >
              <Download size={17} />
              Download Resume
            </a>

          </div>


          {/* SOCIAL ICONS */}

          <div className="hero-socials">

            <a
              href="https://github.com/GSaiCharanTeja"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>


            <a
              href="https://www.linkedin.com/in/gavidisaicharanteja"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={20} />
            </a>


            <a
              href="mailto:gavidisaicharanteja@gmail.com"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>

          </div>

        </div>


        {/* =========================
            RIGHT SIDE
        ========================== */}

        <div className="hero-right">

          <div className="hero-orbit orbit-1"></div>
          <div className="hero-orbit orbit-2"></div>


          {/* TERMINAL */}

          <div className="developer-card">

            <div className="terminal-header">

              <div className="terminal-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>developer.java</span>

            </div>


            <div className="terminal-body">

              <div>
                <span className="code-purple">public</span>{" "}
                <span className="code-blue">class</span>{" "}
                <span className="code-white">Developer</span>{" "}
                {"{"}
              </div>


              <div className="code-indent">
                <span className="code-purple">String</span>{" "}
                <span className="code-green">name</span> ={" "}
                <span className="code-orange">
                  "Sai Charan"
                </span>
                ;
              </div>


              <div className="code-indent">
                <span className="code-purple">String</span>{" "}
                <span className="code-green">role</span> ={" "}
                <span className="code-orange">
                  "Java Developer"
                </span>
                ;
              </div>


              <div className="code-indent">
                <span className="code-purple">boolean</span>{" "}
                <span className="code-green">learning</span> ={" "}
                <span className="code-blue">true</span>;
              </div>


              <br />


              <div className="code-indent">
                <span className="code-purple">void</span>{" "}
                <span className="code-blue">build</span>() {"{"}
              </div>


              <div className="code-indent-double">
                solveProblems();
              </div>

              <div className="code-indent-double">
                buildProjects();
              </div>

              <div className="code-indent-double">
                keepLearning();
              </div>


              <div className="code-indent">
                {"}"}
              </div>


              <div>
                {"}"}
              </div>

            </div>


            <div className="terminal-status">
              <span className="status-dot"></span>
              Available for opportunities
            </div>

          </div>


          {/* FLOATING TECHNOLOGIES */}

          <div className="floating-tech tech-java">
            Java
          </div>

          <div className="floating-tech tech-react">
            React
          </div>

          <div className="floating-tech tech-spring">
            Spring Boot
          </div>

          <div className="floating-tech tech-db">
            PostgreSQL
          </div>


          {/* CENTER LOGO */}

          <div className="hero-center-logo">
            SC
          </div>

        </div>

      </div>


      {/* =========================
          BOTTOM STATS
      ========================== */}

      <div className="hero-stats">

        <div className="stat">
          <strong>Java</strong>
          <span>Primary Language</span>
        </div>

        <div className="stat">
          <strong>DSA</strong>
          <span>Problem Solving</span>
        </div>

        <div className="stat">
          <strong>Web</strong>
          <span>Development</span>
        </div>

        <div className="stat">
          <strong>AI</strong>
          <span>Exploring</span>
        </div>

      </div>


      {/* SCROLL */}

      <button
        className="hero-scroll"
        onClick={scrollToSkills}
      >
        Scroll to explore
        <ArrowDown size={15} />
      </button>

    </section>
  );
}

export default Myself;