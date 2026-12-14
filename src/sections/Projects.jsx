import { useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CloseIcon, ExternalIcon } from "../components/Icons.jsx";
import { projects } from "../data/projects";
import { useModalAccessibility } from "../hooks/useModalAccessibility";
import "./Projects.css";

const AUTOOPS_CONTROLS = [
  { code: "AUD-01", label: "Cluster node readiness" },
  { code: "AUD-02", label: "Pod availability (2/2 replicas)" },
  { code: "AUD-03", label: "ClusterIP internal service isolation" },
  { code: "AUD-04", label: "Explicit container image tag (:v1)" },
  { code: "AUD-05", label: "Disk capacity threshold (<80%)" },
];

function ProjectSpecPanel({ project }) {
  if (project.id === "olist") {
    return (
      <div className="project-spec-panel">
        <div className="spec-panel-head">
          <span>Verified dataset &amp; outputs</span>
          <span>PostgreSQL &middot; Power BI</span>
        </div>

        <dl className="spec-metrics-row">
          {project.metrics.map((metric) => (
            <div className="spec-metric" key={metric.label}>
              <dd>{metric.value}</dd>
              <dt>{metric.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="spec-findings">
          {project.outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (project.id === "autoops-audit") {
    return (
      <div className="project-spec-panel">
        <div className="spec-panel-head">
          <span>Automated security controls</span>
          <span>security_audit.py</span>
        </div>

        <ul className="spec-controls-list">
          {AUTOOPS_CONTROLS.map((control) => (
            <li className="spec-control-row" key={control.code}>
              <span className="spec-control-code">{control.code}</span>
              <span className="spec-control-name">{control.label}</span>
            </li>
          ))}
        </ul>

        <dl className="spec-metrics-row spec-metrics-compact">
          {project.metrics.map((metric) => (
            <div className="spec-metric" key={metric.label}>
              <dd>{metric.value}</dd>
              <dt>{metric.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return null;
}

function ProjectDetail({ project, onClose }) {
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
        className="project-modal-dialog"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-subtitle"
        tabIndex={-1}
      >
        <div className="project-modal-top">
          <div className="project-modal-meta">
            <span className="project-index">Project {project.number}</span>
            <span className="project-category">{project.category}</span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <h2 id="project-modal-title" className="project-modal-title">
          {project.title}
        </h2>

        <p id="project-modal-subtitle" className="project-modal-subtitle">
          {project.subtitle}
        </p>

        <dl className="modal-metrics-bar">
          {project.metrics.map((metric) => (
            <div className="modal-metric" key={metric.label}>
              <dd>{metric.value}</dd>
              <dt>{metric.label}</dt>
            </div>
          ))}
        </dl>

        <div className="modal-block">
          <h3>Overview</h3>
          <p>{project.description}</p>
        </div>

        <div className="modal-block">
          <h3>Challenge</h3>
          <p>{project.challenge}</p>
        </div>

        <div className="modal-block">
          <h3>Approach &amp; implementation</h3>
          <ol className="modal-approach-list">
            {project.approach.map((step, index) => (
              <li key={step}>
                <span className="approach-step-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="modal-block">
          <h3>Outcomes &amp; findings</h3>
          <ul className="modal-outcomes-list">
            {project.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="modal-block">
          <h3>Tools &amp; technologies</h3>
          <div className="meta-tags">
            {project.tools.map((tool) => (
              <span className="meta-tag" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer-actions">
          {project.githubUrl && (
            <a
              className="btn-primary"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View GitHub repository</span>
              <ExternalIcon size={14} />
            </a>
          )}
          <button type="button" className="btn-secondary" onClick={onClose}>
            Back to projects
          </button>
        </div>
      </article>
    </div>,
    document.body
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const flagshipProject = projects[0];
  const pairProjects = projects.slice(1, 3);
  const opsProject = projects[3];

  const renderActions = (project) => (
    <div className="project-actions">
      <button
        type="button"
        className="project-detail-btn"
        onClick={() => setSelectedProject(project)}
      >
        Read case study
      </button>

      {project.githubUrl && (
        <a
          className="project-repo-link"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub</span>
          <ExternalIcon size={13} />
        </a>
      )}
    </div>
  );

  return (
    <section
      id="projects"
      className="projects section-container"
      aria-labelledby="projects-heading"
    >
      <div className="section-header">
        <span className="section-index">03 / SELECTED WORK</span>
        <span className="section-kicker">Projects &amp; Research</span>
      </div>

      <div className="projects-head">
        <h2 id="projects-heading" className="projects-title">
          Ideas turned into real projects.
        </h2>
        <p className="projects-summary">
          Practical analytical systems, computer vision research, and
          infrastructure automation built around real datasets and measurable
          outcomes.
        </p>
      </div>

      <div className="projects-stack">
        {flagshipProject && (
          <article className="project-feature-card">
            <div className="project-feature-copy">
              <div className="project-meta">
                <span className="project-index">
                  {flagshipProject.number} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className="project-category">
                  {flagshipProject.category}
                </span>
              </div>

              <h3>{flagshipProject.title}</h3>
              <p className="project-domain">{flagshipProject.domain}</p>
              <p className="project-description">
                {flagshipProject.description}
              </p>

              <div className="meta-tags">
                {flagshipProject.tools.map((tool) => (
                  <span className="meta-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>

              {renderActions(flagshipProject)}
            </div>

            <ProjectSpecPanel project={flagshipProject} />
          </article>
        )}

        <div className="projects-pair-grid">
          {pairProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-meta">
                <span className="project-index">
                  {project.number} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3>{project.title}</h3>
              <p className="project-domain">{project.domain}</p>
              <p className="project-description">{project.description}</p>

              <dl className="project-inline-metrics">
                {project.metrics.map((metric) => (
                  <div className="inline-metric" key={metric.label}>
                    <dd>{metric.value}</dd>
                    <dt>{metric.label}</dt>
                  </div>
                ))}
              </dl>

              <div className="meta-tags">
                {project.tools.map((tool) => (
                  <span className="meta-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>

              <div className="project-card-foot">{renderActions(project)}</div>
            </article>
          ))}
        </div>

        {opsProject && (
          <article className="project-feature-card">
            <div className="project-feature-copy">
              <div className="project-meta">
                <span className="project-index">
                  {opsProject.number} / {String(projects.length).padStart(2, "0")}
                </span>
                <span className="project-category">{opsProject.category}</span>
              </div>

              <h3>{opsProject.title}</h3>
              <p className="project-domain">{opsProject.domain}</p>
              <p className="project-description">{opsProject.description}</p>

              <div className="meta-tags">
                {opsProject.tools.map((tool) => (
                  <span className="meta-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>

              {renderActions(opsProject)}
            </div>

            <ProjectSpecPanel project={opsProject} />
          </article>
        )}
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
