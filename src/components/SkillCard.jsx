function SkillCard({ name, level, percentage }) {
  return (
    <div className="skill-card">

      <div className="skill-card-top">
        <span className="skill-name">
          {name}
        </span>

        <span className="skill-percentage">
          {percentage}%
        </span>
      </div>

      <div className="skill-progress">
        <div
          className="skill-progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <span className={`skill-level ${level.toLowerCase()}`}>
        {level}
      </span>

    </div>
  );
}

export default SkillCard;