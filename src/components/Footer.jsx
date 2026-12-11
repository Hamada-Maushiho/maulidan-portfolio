import { ArrowUp, Mail, Code2, BriefcaseBusiness } from "lucide-react";
import { contactInfo } from "../data/profile";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer section-container">
      <div className="footer-main">
        <a href="#top" className="brand" aria-label="Back to top">
          M<span>.</span>
        </a>

        <p>Exploring ideas. Building meaningful data &amp; AI solutions.</p>

        <div className="footer-socials" aria-label="Social links">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code2 size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BriefcaseBusiness size={16} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a href={`mailto:${contactInfo.email}`}>
            <Mail size={16} aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {CURRENT_YEAR} Maulidan. All rights reserved.</span>

        <span>Designed &amp; built with curiosity.</span>

        <a href="#top" className="back-to-top">
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
