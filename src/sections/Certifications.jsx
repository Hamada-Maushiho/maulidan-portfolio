import { useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Search,
  ArrowUpRight,
  Award,
  ExternalLink,
  FileText,
  X,
  Filter,
  ShieldCheck,
} from "lucide-react";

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

  const closeCertificate = () => setSelected(null);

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
    >
      <div className="section-heading">
        <span className="section-number">06 / CERTIFICATIONS</span>
        <span className="section-label">CONTINUOUS LEARNING</span>
      </div>

      <div className="certifications-intro">
        <div>
          <p className="eyebrow">COURSES &amp; CREDENTIALS</p>
          <h2>
            Knowledge built
            <br />
            <span>through learning.</span>
          </h2>
        </div>

        <p>
          A collection of professional courses and achievements reflecting my
          continuous exploration of technology, data, and problem-solving.
        </p>
      </div>

      <div className="certification-stats">
        <div>
          <strong>{certifications.length}</strong>
          <span>TOTAL DOCUMENTS</span>
        </div>

        <div>
          <strong>{featuredCertifications.length}</strong>
          <span>KEY CREDENTIALS</span>
        </div>

        <div>
          <strong>{issuerCount}</strong>
          <span>ISSUING ORGANIZATIONS</span>
        </div>
      </div>

      {/* FEATURED CERTIFICATES */}
      <div className="certification-subheading">
        <div>
          <span className="section-number">01 / SELECTED CREDENTIALS</span>
          <h3>Featured certifications</h3>
        </div>

        <span className="featured-count">CORE HIGHLIGHTS</span>
      </div>

      <div className="featured-grid">
        {featuredCertifications.map((item, index) => (
          <button
            className="featured-certificate"
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            aria-label={`View certificate: ${item.title}`}
          >
            <div className="certificate-card-top">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <Award size={21} strokeWidth={1.5} aria-hidden="true" />
            </div>

            <div className="certificate-card-content">
              <span className="certificate-category">{item.category}</span>
              <h4>{item.title}</h4>
              <p>
                {item.issuer}
                {item.platform ? ` · ${item.platform}` : ""}
              </p>
            </div>

            <div className="certificate-card-bottom">
              <span>{item.year}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      {/* COMPLETE CERTIFICATE LIBRARY */}
      <div className="certification-library">
        <div className="certification-subheading">
          <div>
            <span className="section-number">02 / COMPLETE COLLECTION</span>
            <h3>Certification library</h3>
          </div>

          <span className="featured-count" aria-live="polite">
            {filtered.length} DOCUMENTS
          </span>
        </div>

        <div className="certification-controls">
          <label className="certification-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search certificates, issuers, or platforms..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setShowAll(true);
              }}
              aria-label="Search certificates, issuers, or platforms"
            />
          </label>

          <label className="certification-filter">
            <Filter size={15} aria-hidden="true" />
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setShowAll(true);
              }}
              aria-label="Filter certificates by category"
            >
              {certificationCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="certification-list" aria-live="polite">
          {visibleCertificates.map((item) => (
            <article className="certification-row" key={item.id}>
              <div className="certification-row-icon" aria-hidden="true">
                <FileText size={19} strokeWidth={1.5} />
              </div>

              <div className="certification-row-content">
                <h4>{item.title}</h4>
                <p>
                  {item.issuer}
                  {item.platform ? ` (${item.platform})` : ""} · {item.year}
                  {item.credentialLabel ? ` · ${item.credentialLabel}` : ""}
                </p>
              </div>

              <span className="certification-row-category">
                {item.category}
              </span>

              <button
                className="certificate-open-button"
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`View ${item.title}`}
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="certification-empty">
              <Search size={25} aria-hidden="true" />
              <p>No certificates found.</p>
              <span>Try another keyword or category.</span>
            </div>
          )}
        </div>

        {filtered.length > 8 && (
          <button
            className="certification-more"
            type="button"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
          >
            {showAll ? "Show less" : "View all certificates"}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="certification-note">
        <ShieldCheck size={19} aria-hidden="true" />
        <p>
          Certificates are provided as original documents. Verification links
          are available where supported by the issuing platform.
        </p>
      </div>

      {/* CERTIFICATE VIEWER */}
      {selected &&
        createPortal(
          <div
            className="certificate-modal"
            onClick={closeCertificate}
            role="presentation"
          >
            <div
              ref={dialogRef}
              className="certificate-modal-content"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              aria-describedby="certificate-modal-description"
              tabIndex={-1}
            >
              <div className="certificate-modal-header">
                <div>
                  <span className="section-number">CERTIFICATE DETAILS</span>
                  <h3 id="certificate-modal-title">{selected.title}</h3>
                  <p id="certificate-modal-description">
                    {selected.issuer}
                    {selected.platform ? ` · ${selected.platform}` : ""} ·{" "}
                    {selected.year}
                  </p>
                  {selected.credentialLabel && (
                    <p className="certificate-credential-label">
                      {selected.credentialLabel}
                    </p>
                  )}
                </div>

                <button
                  ref={closeButtonRef}
                  className="certificate-modal-close"
                  type="button"
                  onClick={closeCertificate}
                  aria-label="Close certificate viewer"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <iframe
                className="certificate-pdf-viewer"
                src={`${selected.file}#toolbar=1&navpanes=0`}
                title={`PDF certificate: ${selected.title}`}
              />

              <p className="certificate-mobile-note">
                If the embedded PDF preview does not display on your mobile
                browser, tap &ldquo;Open PDF&rdquo; below to view the full
                document directly.
              </p>

              <div className="certificate-modal-actions">
                <a
                  className="certificate-primary-action"
                  href={selected.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF <ExternalLink size={15} aria-hidden="true" />
                </a>

                {hasCourseraVerification && (
                  <a
                    href={`https://coursera.org/verify/${selected.credentialId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify credential{" "}
                    <ShieldCheck size={15} aria-hidden="true" />
                  </a>
                )}

                <button type="button" onClick={closeCertificate}>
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
