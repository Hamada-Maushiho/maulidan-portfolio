
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  Copy,
  Check,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import "./Contact.css";

const contactInfo = {
  email: "maulidanqa682@gmail.com",
  github: "https://github.com/Hamada-Maushiho",
  linkedin: "https://www.linkedin.com/in/maulidanqa/",
};

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.location.href = `mailto:${contactInfo.email}`;
    }
  }

  return (
    <>
      <section id="contact" className="contact section-container">
        <div className="section-heading">
          <span className="section-number">
            07 / GET IN TOUCH
          </span>

          <span className="section-label">
            CONTACT
          </span>
        </div>

        <div className="contact-content">
          <div className="contact-heading">
            <p className="eyebrow">
              HAVE A PROJECT OR OPPORTUNITY?
            </p>

            <h2>
              Let's create
              <br />
              something <span>meaningful.</span>
            </h2>
          </div>

          <div className="contact-description">
            <p>
              I'm always open to exploring new opportunities,
              collaborating on interesting projects, and
              connecting with people who share a passion for
              technology, data, and creative problem-solving.
            </p>

            <a
              href={`mailto:${contactInfo.email}`}
              className="contact-email-link"
            >
              {contactInfo.email}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="contact-bottom">
          <div>
            <span className="contact-caption">
              PREFER TO REACH ME DIRECTLY?
            </span>

            <button
              className="copy-email-button"
              onClick={copyEmail}
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}

              {copied ? "Email copied!" : "Copy email address"}
            </button>
          </div>

          <a
            href={`mailto:${contactInfo.email}`}
            className="contact-primary-button"
          >
            Start a conversation
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>

      <footer className="footer section-container">
        <div className="footer-main">
          <a href="#" className="brand" aria-label="Back to top">
            M<span>.</span>
          </a>

          <p>
            Exploring ideas. Building possibilities.
          </p>

          <div className="footer-socials">
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={19} />
            </a>

            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={19} />
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Maulidan.
            All rights reserved.
          </span>

          <span>
            Designed & built with curiosity.
          </span>

          <a href="#" className="back-to-top">
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>
    </>
  );
}

export default Contact;
