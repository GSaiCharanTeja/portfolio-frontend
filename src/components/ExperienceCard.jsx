function ExperienceCard({
  role,
  company,
  duration,
  location,
  description,
  technologies = [],
}) {
  return (
    <article className="experience-card">

      <div className="experience-header">

        <div>
          <span className="experience-duration">
            {duration}
          </span>

          <h2>{role}</h2>

          <h3>{company}</h3>
        </div>

        {location && (
          <span className="experience-location">
            {location}
          </span>
        )}

      </div>

      <p className="experience-description">
        {description}
      </p>

      {technologies.length > 0 && (
        <div className="experience-technologies">
          {technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>
      )}

    </article>
  );
}

export default ExperienceCard;