import {
  Database,
  FileSpreadsheet,
  Workflow,
  BrainCircuit,
  Users,
  Smartphone,
  GraduationCap,
} from "lucide-react";

import "./Experience.css";

const experiences = [
  {
    id: "dexco",
    number: "01",
    type: "PROFESSIONAL EXPERIENCE",
    organization: "PT Dexco Edu Indonesia",
    role: "Database Administrator Assistant",
    period: "August — October 2026",
    location: "Indonesia",
    description:
      "Supported the development of a web-based psychological assessment platform by designing database structures, preparing assessment data, and coordinating backend data readiness for digital testing workflows.",
    contributions: [
      {
        icon: Database,
        title: "Relational Database Architecture",
        description:
          "Designed and structured a relational database architecture using Supabase for a web-based psychological assessment platform, organizing 12 assessment instruments with approximately 20–300 questions each. The database structure covered tests, items, answer options, answer keys, scoring rules, and normative data.",
      },
      {
        icon: FileSpreadsheet,
        title: "Assessment Data Processing & Standardization",
        description:
          "Processed psychological assessment datasets from PDF source documents into structured CSV and JSON formats. Performed data cleaning, question mapping, and standardization to make the source materials consistent and ready for database ingestion.",
      },
      {
        icon: Workflow,
        title: "Data Validation & CBT Integration",
        description:
          "Validated item sequences, answer options, scoring keys, and normative references to maintain data consistency. Managed assessment data ingestion and database validation in Supabase, while collaborating with developers to align database structures with CBT workflows for test assignment, administration, and result processing.",
      },
    ],
    technologies: [
      "Supabase",
      "PostgreSQL",
      "SQL",
      "Relational Database Design",
      "CSV / JSON",
      "Data Cleaning",
      "Data Validation",
      "CBT Integration",
    ],
  },
  {
    id: "bangkit",
    number: "02",
    type: "PROFESSIONAL DEVELOPMENT",
    organization: "Bangkit Academy by GOTO x Google (MSIB)",
    role: "Machine Learning & AI Capstone",
    period: "February — July 2024",
    location: "Indonesia",
    description:
      "Contributed to Carbon Tracker for Vehicle, a collaborative mobile application project that estimates vehicle carbon emissions and provides recommendations to encourage more environmentally conscious decisions.",
    contributions: [
      {
        icon: BrainCircuit,
        title: "Dataset Preparation & Model Development",
        description:
          "Collected, cleaned, and transformed vehicle-related datasets using Python to prepare input features for a Random Forest Regressor. Developed a machine learning model to estimate vehicle carbon emissions, achieving 92% validation performance.",
      },
      {
        icon: FileSpreadsheet,
        title: "Model Training & Evaluation",
        description:
          "Conducted model training, validation, and performance evaluation. Contributed to a carbon-tracking solution that translates vehicle-related input data into estimated emission outputs to support user awareness and monitoring.",
      },
      {
        icon: Users,
        title: "Cross-functional Collaboration & Deployment",
        description:
          "Collaborated with a six-member cross-functional team to integrate the trained model into an Android application using TensorFlow Lite and Android Studio. Supported carbon emission prediction and recommendation features that suggest actionable ways for users to reduce their environmental impact.",
      },
    ],
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest Regressor",
      "TensorFlow Lite",
      "Android Studio",
    ],
  },
  {
    id: "teaching-assistant",
    number: "03",
    type: "ACADEMIC EXPERIENCE",
    organization: "Universitas AMIKOM Yogyakarta",
    role: "Teaching Assistant — Big Data & Data Analytics",
    period: "February — July 2024",
    location: "Yogyakarta, Indonesia",
    description:
      "Assisted lecturers in delivering Big Data and Data Analytics courses, supporting students through foundational concepts and hands-on data exercises.",
    contributions: [
      {
        icon: GraduationCap,
        title: "Course Delivery Support",
        description:
          "Assisted lecturers in delivering Big Data and Data Analytics courses to more than 60 students per semester, supporting lessons on data processing, analytical methodologies, and fundamental data concepts.",
      },
      {
        icon: Users,
        title: "Practical Learning Facilitation",
        description:
          "Facilitated hands-on learning sessions and practical assignments, guiding students through data preparation, processing workflows, and the application of analytical techniques to real-world data scenarios.",
      },
      {
        icon: Smartphone,
        title: "Academic & Technical Assistance",
        description:
          "Reviewed student assignments, clarified analytical concepts, and helped students troubleshoot practical exercises involving data processing and analytics tools.",
      },
    ],
    technologies: [
      "Big Data",
      "Data Analytics",
      "Data Processing",
      "Data Preparation",
      "SQL",
      "Analytical Methods",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience section-container">
      <div className="section-heading">
        <span className="section-number">04 / EXPERIENCE</span>
        <span className="section-label">MY PROFESSIONAL JOURNEY</span>
      </div>

      <div className="experience-intro">
        <div>
          <p className="eyebrow">WORK & DEVELOPMENT</p>
          <h2>
            Learning, building
            <br />
            and <span>growing.</span>
          </h2>
        </div>
        <p>
          A closer look at the responsibilities, technical contributions,
          and collaborative work behind my professional and academic
          experiences.
        </p>
      </div>

      <div className="experience-timeline">
        {experiences.map((item) => (
          <article className="experience-item" key={item.id}>
            <div className="experience-marker">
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
                  const Icon = contribution.icon;
                  return (
                    <div className="experience-contribution" key={contribution.title}>
                      <div className="experience-contribution-icon">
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
                <span>TOOLS & AREAS</span>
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
