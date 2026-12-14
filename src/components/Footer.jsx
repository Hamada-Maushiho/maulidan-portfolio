import { ExternalIcon } from "./Icons.jsx";
import { contactInfo } from "../data/profile";
import "./Footer.css";

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer section-container">
      <div className="footer-inner">
        <div className="footer-left">
          <a href="#top" className="footer-brand" aria-label="Maulidan home">
            M<span className="brand-dot">.</span>
          </a>
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} Maulidan. Data Analytics, Database &amp; Machine
            Learning.
          </p>
        </div>

        <div className="footer-links">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <ExternalIcon size={12} />
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <ExternalIcon size={12} />
          </a>
          <a href={`mailto:${contactInfo.email}`}>Email</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
