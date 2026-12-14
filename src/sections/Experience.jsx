import { experiences } from "../data/experience";
import "./Experience.css";

const EXPERIENCE_TYPE_LABELS = {
  "PROFESSIONAL EXPERIENCE": "Professional experience",
  "PROFESSIONAL DEVELOPMENT": "Professional development",
  "ACADEMIC EXPERIENCE": "Academic experience",
};

function Experience() {
  return (
    <section
      id="experience"
      className="experience section-container"
      aria-labelledby="experience-heading"
    >
      <div className="section-header">
        <span className="section-index">04 / EXPERIENCE</span>
        <span className="section-kicker">Work &amp; Development</span>
      </div>

      <div className="experience-head">
        <h2 id="experience-heading" className="experience-title">
          Learning, building, and growing.
        </h2>
        <p className="experience-summary">
          Responsibilities, technical contributions, and collaborative delivery
          across industry, national training, and academic teaching roles.
        </p>
      </div>

      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-card" key={item.id}>
            <header className="experience-card-head">
              <div className="experience-identity">
                <div className="experience-kicker-row">
                  <span className="experience-number">{item.number}</span>
                  <span className="experience-type">
                    {EXPERIENCE_TYPE_LABELS[item.type] || item.type}
                  </span>
                </div>
                <h3 className="experience-role-title">{item.role}</h3>
                <p className="experience-org-line">
                  <span>{item.organization}</span>
                  <span className="experience-sep" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="experience-location">{item.location}</span>
                </p>
              </div>

              <div className="experience-period-col">
                <span className="experience-period-label">Period</span>
                <span className="experience-period">{item.period}</span>
              </div>
            </header>

            <p className="experience-desc">{item.description}</p>

            <ol className="experience-contributions">
              {item.contributions.map((contribution, index) => (
                <li
                  className="experience-contribution"
                  key={contribution.title}
                >
                  <span className="contribution-step">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4>{contribution.title}</h4>
                  <p>{contribution.description}</p>
                </li>
              ))}
            </ol>

            <footer className="experience-card-foot">
              <span className="experience-tools-label">Tools &amp; scope</span>
              <div className="meta-tags">
                {item.technologies.map((technology) => (
                  <span className="meta-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
