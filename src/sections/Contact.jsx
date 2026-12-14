import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon, ExternalIcon } from "../components/Icons.jsx";
import { contactInfo } from "../data/profile";
import "./Contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);

      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }

      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2400);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  }

  return (
    <section
      id="contact"
      className="contact section-container"
      aria-labelledby="contact-heading"
    >
      <div className="section-header">
        <span className="section-index">07 / CONTACT</span>
        <span className="section-kicker">Direct Channels</span>
      </div>

      <div className="contact-layout">
        <div className="contact-copy">
          <h2 id="contact-heading" className="contact-title">
            Let&apos;s build something useful together.
          </h2>
          <p className="contact-description">
            Open to data analytics, database engineering, and machine learning
            roles, project collaborations, and technical discussions.
          </p>

          <div className="contact-primary-actions">
            <a href={`mailto:${contactInfo.email}`} className="btn-primary">
              Send an email
            </a>

            <button
              type="button"
              className="btn-secondary"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              <span>{copied ? "Email copied" : "Copy email address"}</span>
            </button>
          </div>
        </div>

        <div className="contact-links-card" aria-label="Direct contact links">
          <a href={`mailto:${contactInfo.email}`} className="contact-link-row">
            <div>
              <span className="contact-link-label">Email</span>
              <span className="contact-link-value">{contactInfo.email}</span>
            </div>
            <span className="contact-link-action">Mail</span>
          </a>

          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link-row"
          >
            <div>
              <span className="contact-link-label">GitHub</span>
              <span className="contact-link-value">github.com/Hamada-Maushiho</span>
            </div>
            <span className="contact-link-action">
              <span>Open</span>
              <ExternalIcon size={13} />
            </span>
          </a>

          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link-row"
          >
            <div>
              <span className="contact-link-label">LinkedIn</span>
              <span className="contact-link-value">linkedin.com/in/maulidanqa</span>
            </div>
            <span className="contact-link-action">
              <span>Open</span>
              <ExternalIcon size={13} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
