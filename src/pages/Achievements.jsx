import { Award, ExternalLink } from "lucide-react";

function Achievements() {
  return (
    <section className="achievements-section">

      <div className="section-label">
        05 — ACHIEVEMENTS
      </div>

      <h1 className="section-title">
        Achievements &{" "}
        <span className="gradient-text">Certificates</span>
      </h1>

      <p className="skills-intro">
        Certifications and achievements that represent my learning,
        practical experience and continuous growth as a software engineer.
      </p>

      <div className="achievement-grid">

        {/* DITS Internship Certificate */}
        <div className="achievement-card">

          <div className="achievement-icon">
            <Award size={28} />
          </div>

          <div className="achievement-content">

            <span className="achievement-type">
              INTERNSHIP CERTIFICATE
            </span>

            <h2>
              Java Technologies Internship
            </h2>

            <h3>
              DITS Company India Pvt. Ltd.
            </h3>

            <p>
              Successfully completed a 45-day internship focused on
              Java Technologies, gaining practical experience in
              software development and programming.
            </p>

            <div className="achievement-details">
              <span>June 2026 — July 2026</span>
              <span>Java Technologies</span>
            </div>

            <a
              href="/certificates/DITS-Certificate.png"
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-button"
            >
              View Certificate
              <ExternalLink size={16} />
            </a>

          </div>

        </div>


        {/* AWS Certificate */}
        <div className="achievement-card">

          <div className="achievement-icon">
            <Award size={28} />
          </div>

          <div className="achievement-content">

            <span className="achievement-type">
              CLOUD CERTIFICATION
            </span>

            <h2>
              AWS Certificate
            </h2>

            <h3>
              Amazon Web Services
            </h3>

            <p>
              Earned an AWS certification demonstrating knowledge
              and understanding of cloud computing concepts and
              Amazon Web Services.
            </p>

            <div className="achievement-details">
              <span>2026</span>
              <span>AWS / Cloud Computing</span>
            </div>

            <a
              href="/certificates/AWS.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-button"
            >
              View Certificate
              <ExternalLink size={16} />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Achievements;