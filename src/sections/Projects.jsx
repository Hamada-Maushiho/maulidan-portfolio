
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  Database,
  ChartNoAxesCombined,
  BrainCircuit,
  Layers3,
  Eye,
  Code2,
} from "lucide-react";

const projects = [
  {
    id: "olist",
    number: "01",
    title: "E-Commerce Analytics",
    subtitle: "Turning complex commerce data into business insights",
    category: "Data Analytics & Business Intelligence",
    domain: "Data Analyst · Business Analyst · Data Visualization",
    description:
      "An end-to-end analytics project using the Brazilian Olist e-commerce dataset. The work connects data engineering, business analysis, and visualization to examine sales, customer behavior, product performance, logistics, and payment trends.",
    challenge:
      "The project involved integrating multiple related datasets with different levels of detail while identifying data quality issues before using the information for business reporting. The goal was to create a reliable analytical foundation and translate the resulting data into actionable business findings.",
    approach: [
      "Processed and analyzed 1.64 million records across 9 datasets using PostgreSQL and SQL. Performed data cleaning, exploratory data analysis (EDA), data quality checks, and reconciliation; identified 775 orders with missing item records, 303 payment-to-order mismatches, and duplicate geolocation records.",
      "Designed a three-layer database architecture consisting of Raw, Staging, and Analytics layers to separate source data, transformation logic, and business-ready outputs.",
      "Developed 11 staging views and 10 analytical tables, structured into 6 dimensions and 4 fact tables. Integrated more than 99K orders, 112K order items, and 103K payment records to support scalable analysis.",
      "Built a five-page interactive Power BI dashboard covering sales performance, customer behavior, product performance, seller logistics, and payment trends.",
      "Interpreted dashboard results to identify business patterns and opportunities related to customer retention, delivery performance, and revenue concentration across product categories.",
    ],
    tools: ["PostgreSQL", "SQL", "Python", "Power BI", "Microsoft Excel"],
    metrics: [
      { value: "1.64M", label: "Records processed" },
      { value: "3 Layers", label: "Database architecture" },
      { value: "5 Pages", label: "Power BI dashboard" },
    ],
    outcomes: [
      "Identified R$13.22M in delivered GMV and an on-time delivery rate of 93.22%.",
      "Found that 97% of customers were one-time customers, highlighting a potential customer-retention opportunity.",
      "Measured that the top 5 product categories contributed 39.8% of revenue.",
    ],
    githubUrl: "https://github.com/Hamada-Maushiho/ollist-ecommerce-analytics",
    icon: ChartNoAxesCombined,
    visual: "analytics",
  },
  {
    id: "smoking-detection",
    number: "02",
    title: "Smoking Activity Detection System",
    subtitle: "Computer vision research for public-space monitoring",
    category: "Undergraduate Thesis · 2026",
    domain: "Data Processing & Computer Vision",
    description:
      "An undergraduate research project that develops and evaluates an object-detection system for identifying smoking-related objects and activity in public spaces. The project combines dataset preparation, YOLOv8 architecture experiments, model benchmarking, and a web application for practical detection.",
    challenge:
      "Cigarettes are small visual objects and can be difficult to detect reliably. The research explored model architecture changes intended to improve small-object detection while considering model size and practical deployment.",
    approach: [
      "Prepared and processed a dataset of 5,786 images containing 11,234 annotations for smoking-activity detection.",
      "Built and benchmarked 8 YOLOv8 models, comparing model performance using object-detection evaluation metrics.",
      "Experimented with 5 architectural modifications using CBAM, MHSA, and a high-resolution P2 detection head to improve detection of small objects.",
      "Achieved 0.908 mAP@50 with YOLOv8n + CBAM + P2, matching YOLOv8s performance while using 73% fewer parameters (3.01M compared with 11.13M).",
      "Improved small-object cigarette detection from 84.2% to 86.1% mAP@50 by adding a P2 detection head and CBAM module to YOLOv8n. YOLOv8m achieved 91.6% overall mAP@50.",
      "Developed a modular Streamlit web application with image, video, and real-time webcam detection modes. The application includes model management, inference, and input handling, with automated summaries for object counts, inference time, confidence scores, and smoking-activity status.",
    ],
    tools: ["Python", "YOLOv8", "CBAM", "MHSA", "P2 Detection Head", "Streamlit", "OpenCV"],
    metrics: [
      { value: "8", label: "Models benchmarked" },
      { value: "91.6%", label: "Overall mAP@50" },
      { value: "5,786", label: "Images" },
    ],
    outcomes: [
      "YOLOv8n + CBAM + P2 reached 0.908 mAP@50 with 73% fewer parameters than YOLOv8s.",
      "Small-object cigarette detection improved from 84.2% to 86.1% mAP@50.",
      "Delivered a working Streamlit interface for image, video, and webcam inference.",
    ],
    githubUrl: "https://github.com/Hamada-Maushiho/Smoking-Detection",
    icon: BrainCircuit,
    visual: "detection",
  },
  {
    id: "carbon-tracker",
    number: "03",
    title: "Carbon Tracker for Vehicle",
    subtitle: "Machine learning applied to vehicle carbon estimation",
    category: "Bangkit Academy Capstone · 2024",
    domain: "Machine Learning & Android Application",
    description:
      "A collaborative capstone project to develop a vehicle carbon-tracking application. The solution uses vehicle-related input data to estimate carbon emissions and provides recommendations to help users understand and reduce their environmental impact.",
    challenge:
      "The project required transforming vehicle-related data into useful model inputs, developing a predictive model, and integrating that model into a mobile application so users could access emission estimates and recommendations.",
    approach: [
      "Collected, cleaned, and transformed vehicle-related datasets using Python to prepare input features for machine learning.",
      "Developed a Random Forest Regressor to estimate vehicle carbon emissions and achieved 92% validation performance.",
      "Conducted model training, validation, and performance evaluation to assess the model's predictive capability.",
      "Collaborated with a six-member cross-functional team to integrate the trained model into an Android application using TensorFlow Lite and Android Studio.",
      "Contributed to application features for carbon-emission prediction and recommendations that suggest practical ways for users to reduce their environmental impact.",
    ],
    tools: ["Python", "Pandas", "Scikit-learn", "Random Forest", "TensorFlow Lite", "Android Studio"],
    metrics: [
      { value: "92%", label: "Validation performance" },
      { value: "6", label: "Team members" },
      { value: "Android", label: "Target platform" },
    ],
    outcomes: [
      "Translated vehicle input data into estimated carbon-emission outputs.",
      "Integrated the trained model into an Android application with TensorFlow Lite.",
      "Combined prediction functionality with user-facing recommendations.",
    ],
    githubUrl: "",
    icon: Database,
    visual: "carbon",
  },
];

function ProjectVisual({ type }) {
  if (type === "analytics") {
    return (
      <div className="project-visual analytics-visual">
        <div className="visual-topbar">
          <span>OLIST / ANALYTICS</span>
          <span>BUSINESS OVERVIEW</span>
        </div>

        <div className="visual-heading">
          <div>
            <span>PERFORMANCE REPORT</span>
            <strong>Business Insights</strong>
          </div>
          <ChartNoAxesCombined size={25} />
        </div>

        <div className="visual-metrics">
          <div>
            <span>RECORDS</span>
            <strong>1.64M</strong>
          </div>
          <div>
            <span>DATASETS</span>
            <strong>09</strong>
          </div>
          <div>
            <span>REPORTS</span>
            <strong>05</strong>
          </div>
        </div>

        <div className="visual-chart">
          <div className="chart-label">
            <span>Sales Performance</span>
            <span>Analytics</span>
          </div>
          <div className="chart-bars">
            {[35, 52, 43, 68, 50, 78, 60, 90, 72, 100, 83, 95].map(
              (height, index) => (
                <div
                  key={index}
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual detection-visual">
      <div className="visual-topbar">
        <span>{type === "carbon" ? "MACHINE LEARNING / CARBON TRACKER" : "COMPUTER VISION / YOLOv8"}</span>
        <span>{type === "carbon" ? "EMISSION PREDICTION" : "DETECTION SYSTEM"}</span>
      </div>

      <div className="detection-scene">
        <div className="scene-grid" />

        <div className="detection-box detection-box-one">
          <span>DETECTION 01</span>
        </div>

        <div className="detection-box detection-box-two">
          <span>DETECTION 02</span>
        </div>

        <div className="detection-center">
          {type === "carbon" ? (
            <Database size={38} strokeWidth={1.3} />
          ) : (
            <Eye size={38} strokeWidth={1.3} />
          )}
          <span>{type === "carbon" ? "CARBON ESTIMATION" : "OBJECT DETECTION"}</span>
        </div>
      </div>

      <div className="detection-status">
        <span>{type === "carbon" ? "MODEL: RANDOM FOREST" : "MODEL: YOLOv8"}</span>
        <span>{type === "carbon" ? "VALIDATION: 92%" : "mAP@50: 91.6%"}</span>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onClose }) {
  const Icon = project.icon;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return createPortal(
    <div className="project-modal" onClick={onClose}>
      <article
        className="project-modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={21} />
        </button>

        <div className="modal-heading">
          <span className="section-number">
            PROJECT / {project.number}
          </span>
          <span className="project-category">
            {project.category}
          </span>
        </div>

        <div className="modal-title">
          <Icon size={27} />
          <h2>{project.title}</h2>
        </div>

        <p className="modal-subtitle">{project.subtitle}</p>

        <ProjectVisual type={project.visual} />

        <div className="modal-section">
          <span className="section-number">OVERVIEW</span>
          <p>{project.description}</p>
        </div>

        <div className="modal-section">
          <span className="section-number">THE CHALLENGE</span>
          <p>{project.challenge}</p>
        </div>

        <div className="modal-section">
          <span className="section-number">APPROACH & IMPLEMENTATION</span>

          <ul className="approach-list">
            {project.approach.map((item, index) => (
              <li key={index}>
                <span>0{index + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <span className="section-number">KEY RESULTS</span>

          <div className="modal-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <span className="section-number">OUTCOMES & FINDINGS</span>
          <ul className="project-summary-list">
            {project.outcomes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {project.githubUrl && (
          <div className="modal-section">
            <a
              className="project-github-link"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={16} />
              View GitHub Repository
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}

        <div className="modal-section">
          <span className="section-number">TOOLS & TECHNOLOGIES</span>

          <div className="skill-tags modal-tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <button className="modal-back" onClick={onClose}>
          <ArrowRight size={17} />
          Back to projects
        </button>
      </article>
    </div>,
    document.body
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects section-container">
      <div className="section-heading">
        <span className="section-number">03 / SELECTED WORK</span>
        <span className="section-label">PROJECTS & RESEARCH</span>
      </div>

      <div className="projects-intro">
        <div>
          <p className="eyebrow">A SELECTION OF MY WORK</p>
          <h2>
            Ideas turned into
            <br />
            <span>real projects.</span>
          </h2>
        </div>

        <p>
          A collection of practical experiments, analytical
          projects, and academic research exploring the
          intersection of data and technology.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <article className="project-card" key={project.id}>
              <div className="project-card-visual">
                <ProjectVisual type={project.visual} />
              </div>

              <div className="project-card-content">
                <div className="project-card-meta">
                  <span>{project.number} / 03</span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-domain">{project.domain}</p>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="skill-tags project-tags">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <div className="project-card-bottom">
                  <div className="project-card-actions">
                    <button
                      className="project-view-button"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Case Study
                      <ArrowUpRight size={17} />
                    </button>

                    {project.githubUrl && (
                      <a
                        className="project-github-link"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Code2 size={15} />
                        GitHub
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>

                  <Icon size={22} className="project-type-icon" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-footer">
        <Layers3 size={19} />
        <p>
          More projects and professional experiences will be
          added as this portfolio grows.
        </p>
      </div>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

export default Projects;
