
import {
  Database,
  ChartNoAxesCombined,
  BrainCircuit,
  Code2,
  Palette,
  FileSpreadsheet,
  Workflow,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Data Analytics",
    description:
      "Transforming raw data into insights through analysis and visualization.",
    icon: ChartNoAxesCombined,
    skills: ["Python", "SQL", "Microsoft Excel", "Power BI", "R"],
  },
  {
    number: "02",
    title: "Database Management",
    description:
      "Designing, organizing, and managing structured relational databases.",
    icon: Database,
    skills: ["PostgreSQL", "Supabase", "Database Design", "Data Validation"],
  },
  {
    number: "03",
    title: "Machine Learning & AI",
    description:
      "Building predictive models and computer vision-based solutions.",
    icon: BrainCircuit,
    skills: ["YOLOv8", "Random Forest", "Model Training", "Computer Vision"],
  },
  {
    number: "04",
    title: "Development",
    description:
      "Working with development tools and building digital applications.",
    icon: Code2,
    skills: ["JavaScript", "GitHub", "Streamlit", "TensorFlow Lite"],
  },
  {
    number: "05",
    title: "Data Processing",
    description:
      "Preparing, cleaning, transforming, and validating datasets.",
    icon: Workflow,
    skills: ["Data Cleaning", "EDA", "Data Transformation", "Data Quality"],
  },
  {
    number: "06",
    title: "Design & Visualization",
    description:
      "Creating clear visual communication and digital experiences.",
    icon: Palette,
    skills: ["Figma", "Canva", "Data Visualization", "Dashboard Design"],
  },
];

function Skills() {
  return (
    <section id="expertise" className="skills section-container">
      <div className="section-heading">
        <span className="section-number">02 / EXPERTISE</span>
        <span className="section-label">WHAT I WORK WITH</span>
      </div>

      <div className="skills-intro">
        <div>
          <p className="eyebrow">TOOLS & CAPABILITIES</p>
          <h2>
            A multidisciplinary
            <br />
            <span>skill set.</span>
          </h2>
        </div>

        <p>
          A combination of analytical thinking, technical
          knowledge, and creative problem-solving across
          different areas of technology.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article className="skill-card" key={group.number}>
              <div className="skill-card-top">
                <span>{group.number} / 06</span>
                <Icon size={23} strokeWidth={1.5} />
              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">
                {group.description}
              </p>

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
