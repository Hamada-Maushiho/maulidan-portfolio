import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  CloseIcon,
  DocumentIcon,
  ExternalIcon,
  SearchIcon,
} from "../components/Icons.jsx";
import {
  certifications,
  certificationCategories,
  featuredCertifications,
} from "../data/certifications";
import { useModalAccessibility } from "../hooks/useModalAccessibility";

import "./Certifications.css";

function Certifications() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [pdfStatus, setPdfStatus] = useState("idle");
  const [showAll, setShowAll] = useState(false);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const filtered = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return certifications.filter((item) => {
      const searchableText = [
        item.title,
        item.issuer,
        item.platform,
        item.category,
        item.credentialId,
        item.credentialLabel,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(normalizedSearch);
      const matchesCategory =
        category === "All" || item.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const issuerCount = useMemo(
    () => new Set(certifications.map((item) => item.issuer)).size,
    []
  );

  const visibleCertificates = showAll ? filtered : filtered.slice(0, 8);

  const openCertificate = (item) => {
    setSelected(item);
    setPdfStatus("loading");
  };

  const closeCertificate = () => {
    setSelected(null);
    setPdfStatus("idle");
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setShowAll(false);
  };

  useModalAccessibility({
    isOpen: Boolean(selected),
    onClose: closeCertificate,
    dialogRef,
    initialFocusRef: closeButtonRef,
  });

  const hasCourseraVerification = Boolean(
    selected && selected.platform === "Coursera" && selected.credentialId
  );

  return (
    <section
      id="certifications"
      className="certifications section-container"
      aria-labelledby="certifications-heading"
    >
      <div className="section-header">
        <span className="section-index">06 / CERTIFICATIONS</span>
        <span className="section-kicker">Courses &amp; Credentials</span>
      </div>

      <div className="certifications-head">
        <div>
          <h2 id="certifications-heading" className="certifications-title">
            Knowledge built through learning.
          </h2>
          <p className="certifications-summary">
            Original course certificates and academic awards covering data
            analytics, mathematics, machine learning, and software tooling.
          </p>
        </div>

        <dl className="certification-stats">
          <div>
            <dd>{certifications.length}</dd>
            <dt>Documents</dt>
          </div>
          <div>
            <dd>{featuredCertifications.length}</dd>
            <dt>Featured</dt>
          </div>
          <div>
            <dd>{issuerCount}</dd>
            <dt>Issuers</dt>
          </div>
        </dl>
      </div>

      <div className="cert-subsection">
        <div className="cert-subhead">
          <h3>Featured credentials</h3>
          <span>Core highlights</span>
        </div>

        <div className="featured-grid">
          {featuredCertifications.map((item, index) => (
            <button
              className="featured-card"
              key={item.id}
              type="button"
              onClick={() => openCertificate(item)}
              aria-label={`Open certificate: ${item.title}`}
            >
              <div className="featured-card-top">
                <span className="cert-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="cert-year">{item.year}</span>
              </div>

              <span className="cert-cat">{item.category}</span>
              <span className="featured-card-title">{item.title}</span>
              <span className="featured-card-issuer">
                {item.issuer}
                {item.platform ? ` · ${item.platform}` : ""}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="cert-subsection">
        <div className="cert-subhead">
          <h3>Complete certificate library</h3>
          <span aria-live="polite">
            {filtered.length} of {certifications.length} documents
          </span>
        </div>

        <div className="cert-controls">
          <div className="cert-search-field">
            <label htmlFor="cert-search-input" className="cert-search-label">
              Search certificates
            </label>
            <div className="cert-search-box">
              <span className="cert-search-icon">
                <SearchIcon size={16} />
              </span>
              <input
                id="cert-search-input"
                type="search"
                placeholder="Title, issuer, platform, or credential ID"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setShowAll(true);
                }}
              />
              {search && (
                <button
                  type="button"
                  className="cert-clear-btn"
                  onClick={() => setSearch("")}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div
            className="cert-filter-bar"
            role="group"
            aria-label="Filter certificates by category"
          >
            {certificationCategories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={
                    isActive ? "filter-pill active" : "filter-pill"
                  }
                  aria-pressed={isActive}
                  onClick={() => {
                    setCategory(cat);
                    setShowAll(true);
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="cert-list" aria-live="polite">
          {visibleCertificates.map((item) => (
            <article className="cert-row" key={item.id}>
              <div className="cert-row-main">
                <span className="cert-row-icon">
                  <DocumentIcon size={16} />
                </span>
                <div className="cert-row-text">
                  <h4>{item.title}</h4>
                  <p>
                    {item.issuer}
                    {item.platform ? ` (${item.platform})` : ""} &middot;{" "}
                    {item.year}
                    {item.credentialLabel ? ` · ${item.credentialLabel}` : ""}
                  </p>
                </div>
              </div>

              <div className="cert-row-end">
                <span className="cert-row-cat">{item.category}</span>
                <button
                  type="button"
                  className="cert-open-btn"
                  onClick={() => openCertificate(item)}
                  aria-label={`Open PDF for ${item.title}`}
                >
                  Open PDF
                </button>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="cert-empty" role="status">
              <p className="cert-empty-title">
                No certificates match{" "}
                {search.trim() ? `"${search.trim()}"` : "this filter"}
                {category !== "All" ? ` in ${category}` : ""}.
              </p>
              <p className="cert-empty-hint">
                Clear the search term or switch back to All categories to view
                all {certifications.length} documents.
              </p>
              <button
                type="button"
                className="btn-secondary"
                onClick={resetFilters}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {filtered.length > 8 && (
          <div className="cert-more-wrap">
            <button
              className="btn-secondary"
              type="button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
            >
              {showAll
                ? "Show fewer certificates"
                : `Show all ${filtered.length} certificates`}
            </button>
          </div>
        )}
      </div>

      <p className="cert-footnote">
        All certificates are hosted as original PDF documents. External
        verification links are included for Coursera credentials.
      </p>

      {selected &&
        createPortal(
          <div
            className="cert-modal"
            onClick={closeCertificate}
            role="presentation"
          >
            <div
              ref={dialogRef}
              className="cert-modal-dialog"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              aria-describedby="cert-modal-desc"
              tabIndex={-1}
            >
              <div className="cert-modal-header">
                <div className="cert-modal-heading">
                  <span className="cert-num">Certificate document</span>
                  <h3 id="cert-modal-title">{selected.title}</h3>
                  <p id="cert-modal-desc">
                    {selected.issuer}
                    {selected.platform ? ` · ${selected.platform}` : ""} &middot;{" "}
                    {selected.year}
                  </p>
                  {selected.credentialLabel && (
                    <p className="cert-credential-note">
                      {selected.credentialLabel}
                    </p>
                  )}
                </div>

                <button
                  ref={closeButtonRef}
                  className="modal-close-btn"
                  type="button"
                  onClick={closeCertificate}
                  aria-label="Close certificate viewer"
                >
                  <CloseIcon size={18} />
                </button>
              </div>

              <div className="cert-pdf-frame">
                {pdfStatus === "loading" && (
                  <div className="cert-pdf-status" role="status" aria-live="polite">
                    Loading PDF preview...
                  </div>
                )}

                {pdfStatus === "error" ? (
                  <div className="cert-pdf-error" role="alert">
                    <p>Inline PDF preview could not be loaded in this browser.</p>
                    <a
                      className="btn-primary"
                      href={selected.file}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>Open PDF directly</span>
                      <ExternalIcon size={14} />
                    </a>
                  </div>
                ) : (
                  <iframe
                    className="cert-pdf-viewer"
                    src={`${selected.file}#toolbar=1&navpanes=0`}
                    title={`PDF certificate: ${selected.title}`}
                    width="100%"
                    height="480"
                    onLoad={() => setPdfStatus("ready")}
                    onError={() => setPdfStatus("error")}
                  />
                )}
              </div>

              <p className="cert-mobile-hint">
                If your mobile browser does not render embedded PDFs, select
                &ldquo;Open PDF&rdquo; below to view the full document.
              </p>

              <div className="cert-modal-actions">
                <a
                  className="btn-primary"
                  href={selected.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open PDF</span>
                  <ExternalIcon size={14} />
                </a>

                {hasCourseraVerification && (
                  <a
                    className="btn-secondary"
                    href={`https://coursera.org/verify/${selected.credentialId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Verify on Coursera</span>
                    <ExternalIcon size={14} />
                  </a>
                )}

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={closeCertificate}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

export default Certifications;
