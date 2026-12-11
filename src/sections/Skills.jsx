import {
  Database,
  ChartNoAxesCombined,
  BrainCircuit,
  Code2,
  Palette,
  Workflow,
} from "lucide-react";

import { skillGroups } from "../data/profile";
import "./Skills.css";

const skillIcons = {
  analytics: ChartNoAxesCombined,
  database: Database,
  ml: BrainCircuit,
  development: Code2,
  processing: Workflow,
  design: Palette,
};

function Skills() {
  return (
    <section id="expertise" className="skills section-container">
      <div className="section-heading">
        <span className="section-number">02 / EXPERTISE</span>
        <span className="section-label">WHAT I WORK WITH</span>
      </div>

      <div className="skills-intro">
        <div>
          <p className="eyebrow">TOOLS &amp; CAPABILITIES</p>
          <h2>
            A multidisciplinary
            <br />
            <span>skill set.</span>
          </h2>
        </div>

        <p>
          A combination of analytical thinking, technical knowledge, and
          creative problem-solving across different areas of technology.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = skillIcons[group.iconName] || Code2;

          return (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span>
                  {group.number} / {String(skillGroups.length).padStart(2, "0")}
                </span>
                <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
