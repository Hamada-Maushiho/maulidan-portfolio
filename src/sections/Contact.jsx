import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";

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
      }, 2000);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  }

  return (
    <section id="contact" className="contact section-container">
      <div className="section-heading">
        <span className="section-number">07 / GET IN TOUCH</span>
        <span className="section-label">CONTACT</span>
      </div>

      <div className="contact-content">
        <div className="contact-heading">
          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>

          <h2>
            Let&apos;s create
            <br />
            something <span>meaningful.</span>
          </h2>
        </div>

        <div className="contact-description">
          <p>
            I&apos;m always open to exploring new opportunities, collaborating
            on interesting projects, and connecting with people who share a
            passion for technology, data, and creative problem-solving.
          </p>

          <a
            href={`mailto:${contactInfo.email}`}
            className="contact-email-link"
          >
            {contactInfo.email}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="contact-bottom">
        <div>
          <span className="contact-caption">PREFER TO REACH ME DIRECTLY?</span>

          <button
            type="button"
            className="copy-email-button"
            onClick={copyEmail}
            aria-live="polite"
          >
            {copied ? (
              <Check size={17} aria-hidden="true" />
            ) : (
              <Copy size={17} aria-hidden="true" />
            )}

            {copied ? "Email copied!" : "Copy email address"}
          </button>
        </div>

        <a
          href={`mailto:${contactInfo.email}`}
          className="contact-primary-button"
        >
          Start a conversation
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default Contact;
