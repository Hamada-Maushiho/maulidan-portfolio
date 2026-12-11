import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  ChartNoAxesCombined,
  BrainCircuit,
  Layers3,
  Eye,
  Code2,
  Leaf,
  ShieldCheck,
} from "lucide-react";

import { projects } from "../data/projects";
import { useModalAccessibility } from "../hooks/useModalAccessibility";
import "./Projects.css";

const projectIcons = {
  analytics: ChartNoAxesCombined,
  ml: BrainCircuit,
  carbon: Leaf,
  ops: ShieldCheck,
};

function ProjectVisual({ type }) {
  if (type === "analytics") {
    return (
      <div className="project-visual analytics-visual" aria-hidden="true">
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
                <div key={index} style={{ height: `${height}%` }} />
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === "carbon") {
    const emissionFactors = [
      { label: "FUEL CONSUMPTION", weight: "86%", width: 86 },
      { label: "ENGINE DISPLACEMENT", weight: "72%", width: 72 },
      { label: "VEHICLE CLASS & CYLINDERS", weight: "58%", width: 58 },
    ];

    return (
      <div className="project-visual carbon-visual" aria-hidden="true">
        <div className="visual-topbar">
          <span>MACHINE LEARNING / CARBON TRACKER</span>
          <span>EMISSION ESTIMATOR</span>
        </div>

        <div className="carbon-hero">
          <div>
            <span>REGRESSION OUTPUT</span>
            <strong>
              CO₂ <small>g/km prediction</small>
            </strong>
          </div>
          <Leaf size={28} strokeWidth={1.5} />
        </div>

        <div className="carbon-factors">
          {emissionFactors.map((factor) => (
            <div className="carbon-factor-row" key={factor.label}>
              <div className="carbon-factor-label">
                <span>{factor.label}</span>
                <span>{factor.weight}</span>
              </div>
              <div className="carbon-bar-track">
                <div
                  className="carbon-bar-fill"
                  style={{ width: `${factor.width}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="carbon-status">
          <span>MODEL: RANDOM FOREST · TFLITE</span>
          <span>VALIDATION: 92%</span>
        </div>
      </div>
    );
  }

  if (type === "ops") {
    const auditControls = [
      { code: "AUD-01", name: "Cluster Node Readiness", status: "PASS" },
      { code: "AUD-02", name: "Pod Availability (2/2)", status: "PASS" },
      { code: "AUD-03", name: "ClusterIP Isolation", status: "PASS" },
      { code: "AUD-04", name: "Explicit Image Tag (:v1)", status: "PASS" },
      { code: "AUD-05", name: "Disk Capacity (<80%)", status: "PASS" },
    ];

    return (
      <div className="project-visual ops-visual" aria-hidden="true">
        <div className="visual-topbar">
          <span>AUTOOPS / INFRASTRUCTURE</span>
          <span>BAU &amp; COMPLIANCE</span>
        </div>

        <div className="ops-header">
          <div>
            <span>SECURITY AUDIT REPORT</span>
            <strong>payment-api:v1</strong>
          </div>
          <ShieldCheck size={24} strokeWidth={1.6} />
        </div>

        <div className="ops-controls">
          {auditControls.map((control) => (
            <div className="ops-control-row" key={control.code}>
              <span className="ops-control-code">{control.code}</span>
              <span className="ops-control-name">{control.name}</span>
              <span className="ops-control-status">{control.status}</span>
            </div>
          ))}
        </div>

        <div className="ops-status">
          <span>DOCKER · K8S · BASH · TERRAFORM</span>
          <span>5/5 PASSED</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual detection-visual" aria-hidden="true">
      <div className="visual-topbar">
        <span>COMPUTER VISION / YOLOv8</span>
        <span>DETECTION SYSTEM</span>
      </div>

      <div className="detection-scene">
        <div className="scene-grid" />

        <div className="detection-box detection-box-one">
          <span>SMOKING 0.91</span>
        </div>

        <div className="detection-box detection-box-two">
          <span>CIGARETTE 0.86</span>
        </div>

        <div className="detection-center">
          <Eye size={38} strokeWidth={1.3} />
          <span>OBJECT DETECTION</span>
        </div>
      </div>

      <div className="detection-status">
        <span>MODEL: YOLOv8 + CBAM + P2</span>
        <span>mAP@50: 91.6%</span>
      </div>
    </div>
  );
}

function ProjectDetail({ project, onClose }) {
  const Icon = projectIcons[project.iconName] || Layers3;
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useModalAccessibility({
    isOpen: Boolean(project),
    onClose,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  return createPortal(
    <div className="project-modal" onClick={onClose} role="presentation">
      <article
        ref={dialogRef}
        className="project-modal-content"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-subtitle"
        tabIndex={-1}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={21} aria-hidden="true" />
        </button>

        <div className="modal-heading">
          <span className="section-number">PROJECT / {project.number}</span>
          <span className="project-category">{project.category}</span>
        </div>

        <div className="modal-title">
          <Icon size={27} aria-hidden="true" />
          <h2 id="project-modal-title">{project.title}</h2>
        </div>

        <p id="project-modal-subtitle" className="modal-subtitle">
          {project.subtitle}
        </p>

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
          <span className="section-number">APPROACH &amp; IMPLEMENTATION</span>

          <ul className="approach-list">
            {project.approach.map((item, index) => (
              <li key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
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
          <span className="section-number">OUTCOMES &amp; FINDINGS</span>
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
              rel="noopener noreferrer"
            >
              <Code2 size={16} aria-hidden="true" />
              View GitHub Repository
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="modal-section">
          <span className="section-number">TOOLS &amp; TECHNOLOGIES</span>

          <div className="skill-tags modal-tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <button type="button" className="modal-back" onClick={onClose}>
          <ArrowRight size={17} aria-hidden="true" />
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
        <span className="section-label">PROJECTS &amp; RESEARCH</span>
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
          A collection of practical experiments, analytical projects, and
          academic research exploring the intersection of data and technology.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project) => {
          const Icon = projectIcons[project.iconName] || Layers3;

          return (
            <article className="project-card" key={project.id}>
              <div className="project-card-visual">
                <ProjectVisual type={project.visual} />
              </div>

              <div className="project-card-content">
                <div className="project-card-meta">
                  <span>
                    {project.number} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.category}</span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-domain">{project.domain}</p>

                <p className="project-description">{project.description}</p>

                <div className="skill-tags project-tags">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <div className="project-card-bottom">
                  <div className="project-card-actions">
                    <button
                      type="button"
                      className="project-view-button"
                      onClick={() => setSelectedProject(project)}
                    >
                      View Case Study
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </button>

                    {project.githubUrl && (
                      <a
                        className="project-github-link"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Code2 size={15} aria-hidden="true" />
                        GitHub
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <Icon
                    size={22}
                    className="project-type-icon"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-footer">
        <Layers3 size={19} aria-hidden="true" />
        <p>
          More projects and professional experiences will be added as this
          portfolio grows.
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
