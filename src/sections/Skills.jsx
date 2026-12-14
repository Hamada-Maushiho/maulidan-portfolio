import { skillGroups } from "../data/profile";
import "./Skills.css";

function Skills() {
  const coreSkills = skillGroups.filter((group) => group.tier === "core");
  const supportingSkills = skillGroups.filter(
    (group) => group.tier === "supporting"
  );

  return (
    <section
      id="expertise"
      className="skills section-container"
      aria-labelledby="skills-heading"
    >
      <div className="section-header">
        <span className="section-index">02 / EXPERTISE</span>
        <span className="section-kicker">Tools &amp; Capabilities</span>
      </div>

      <div className="skills-head">
        <h2 id="skills-heading" className="skills-title">
          A multidisciplinary skill set.
        </h2>
        <p className="skills-summary">
          A combination of analytical thinking, technical knowledge, and
          practical problem-solving across data, databases, and applied machine
          learning.
        </p>
      </div>

      <div className="skills-core-grid">
        {coreSkills.map((group) => (
          <article className="skill-core-card" key={group.number}>
            <div className="skill-core-top">
              <span className="skill-number">{group.number}</span>
              <span className="skill-tier-label">Core focus</span>
            </div>

            <h3>{group.title}</h3>
            <p className="skill-desc">{group.description}</p>

            <div className="meta-tags">
              {group.skills.map((skill) => (
                <span className="meta-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-supporting" aria-label="Supporting capabilities">
        <div className="skills-supporting-label">Supporting disciplines</div>

        <div className="skills-ledger">
          {supportingSkills.map((group) => (
            <article className="skill-ledger-row" key={group.number}>
              <div className="skill-ledger-identity">
                <span className="skill-number">{group.number}</span>
                <h3>{group.title}</h3>
              </div>

              <p className="skill-ledger-desc">{group.description}</p>

              <div className="meta-tags skill-ledger-tags">
                {group.skills.map((skill) => (
                  <span className="meta-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
