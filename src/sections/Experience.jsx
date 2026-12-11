import {
  Database,
  FileSpreadsheet,
  Workflow,
  BrainCircuit,
  Users,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";

import { experiences } from "../data/experience";
import "./Experience.css";

const contributionIcons = {
  database: Database,
  spreadsheet: FileSpreadsheet,
  workflow: Workflow,
  ml: BrainCircuit,
  users: Users,
  education: GraduationCap,
  review: ClipboardCheck,
};

function Experience() {
  return (
    <section id="experience" className="experience section-container">
      <div className="section-heading">
        <span className="section-number">04 / EXPERIENCE</span>
        <span className="section-label">MY PROFESSIONAL JOURNEY</span>
      </div>

      <div className="experience-intro">
        <div>
          <p className="eyebrow">WORK &amp; DEVELOPMENT</p>
          <h2>
            Learning, building
            <br />
            and <span>growing.</span>
          </h2>
        </div>
        <p>
          A closer look at the responsibilities, technical contributions, and
          collaborative work behind my professional and academic experiences.
        </p>
      </div>

      <div className="experience-timeline">
        {experiences.map((item) => (
          <article className="experience-item" key={item.id}>
            <div className="experience-marker" aria-hidden="true">
              <span>{item.number}</span>
              <div className="experience-line" />
            </div>

            <div className="experience-card">
              <div className="experience-card-header">
                <span className="experience-type">{item.type}</span>
                <span className="experience-period">{item.period}</span>
              </div>

              <div className="experience-role">
                <div>
                  <h3>{item.role}</h3>
                  <p className="experience-organization">
                    {item.organization}
                  </p>
                </div>
                <span className="experience-location">{item.location}</span>
              </div>

              <p className="experience-description">{item.description}</p>

              <div className="experience-contributions">
                {item.contributions.map((contribution) => {
                  const Icon =
                    contributionIcons[contribution.iconName] || Workflow;
                  return (
                    <div
                      className="experience-contribution"
                      key={contribution.title}
                    >
                      <div
                        className="experience-contribution-icon"
                        aria-hidden="true"
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <h4>{contribution.title}</h4>
                        <p>{contribution.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="experience-technologies">
                <span>TOOLS &amp; AREAS</span>
                <div className="skill-tags">
                  {item.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
