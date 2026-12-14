import { useEffect, useRef, useState } from "react";
import {
  HomeIcon,
  ProjectsIcon,
  CareerIcon,
  CertsIcon,
  ContactIcon,
  ExternalIcon,
  SectionsIcon,
  CloseIcon,
  SunIcon,
  MoonIcon,
} from "./components/Icons.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Education from "./sections/Education.jsx";
import Certifications from "./sections/Certifications.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { contactInfo, mobileTabItems, navigationItems } from "./data/profile";
import { certifications } from "./data/certifications";

import "./App.css";

const TAB_ICONS = {
  home: HomeIcon,
  projects: ProjectsIcon,
  career: CareerIcon,
  certs: CertsIcon,
  contact: ContactIcon,
};

const THEME_STORAGE_KEY = "portfolio-theme";

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }

  return "dark";
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const drawerTriggerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "light" ? "#f8f8f6" : "#171816"
      );
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted environments.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        drawerTriggerRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 900) {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const trackedIds = ["top", ...navigationItems.map((item) => item.id)];
    const sectionElements = trackedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sectionElements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  return (
    <div className="portfolio" id="top">
      <div className="hero-wash" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a
            href="#top"
            className="brand"
            aria-label="Maulidan home"
            onClick={closeDrawer}
          >
            M<span className="brand-dot">.</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={isActive ? "nav-link active" : "nav-link"}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
              title={
                theme === "dark"
                  ? "Switch to light theme"
                  : "Switch to dark theme"
              }
            >
              {theme === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
            </button>

            <a href="#contact" className="header-cta">
              Email Maulidan
            </a>

            <button
              ref={drawerTriggerRef}
              type="button"
              className="drawer-toggle"
              onClick={() => setDrawerOpen((current) => !current)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-section-drawer"
              aria-label={drawerOpen ? "Close section menu" : "Open section menu"}
            >
              {drawerOpen ? <CloseIcon size={16} /> : <SectionsIcon size={16} />}
              <span>{drawerOpen ? "Close" : "Sections"}</span>
            </button>
          </div>
        </div>

        {drawerOpen && (
          <nav
            id="mobile-section-drawer"
            className="mobile-drawer"
            aria-label="All portfolio sections"
          >
            {navigationItems.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={isActive ? "drawer-link active" : "drawer-link"}
                  aria-current={isActive ? "location" : undefined}
                  onClick={closeDrawer}
                >
                  <span className="drawer-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {drawerOpen && (
        <div
          className="drawer-backdrop"
          aria-hidden="true"
          onClick={closeDrawer}
        />
      )}

      <main id="main-content" tabIndex={-1}>
        <section className="hero section-container" aria-labelledby="hero-heading">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-context">
                Maulidan &middot; Data Analytics, Database &amp; Machine Learning
              </p>

              <h1 id="hero-heading" className="hero-title">
                Turning ideas into{" "}
                <span className="hero-title-accent">meaningful</span> solutions.
              </h1>

              <p className="hero-description">
                Informatics graduate focused on data analytics, relational
                database management, and machine learning, building structured
                systems that turn complex data into clear decisions.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="btn-primary">
                  View selected projects
                </a>
                <a href="#certifications" className="btn-secondary">
                  Browse {certifications.length} certificates
                </a>
              </div>
            </div>

            <aside className="hero-dossier" aria-label="Profile summary">
              <div className="dossier-top">
                <span className="dossier-status">
                  <span className="status-indicator" aria-hidden="true" />
                  Open to opportunities
                </span>
                <span className="dossier-meta">Jakarta &middot; GMT+7</span>
              </div>

              <dl className="dossier-list">
                <div className="dossier-row">
                  <dt>Education</dt>
                  <dd>
                    Bachelor of Informatics, Universitas AMIKOM Yogyakarta
                  </dd>
                </div>

                <div className="dossier-row">
                  <dt>Academic standing</dt>
                  <dd>GPA 3.89 / 4.00 (Graduated Oct 2026)</dd>
                </div>

                <div className="dossier-row">
                  <dt>Recent role</dt>
                  <dd>
                    Database Administrator Assistant, PT Dexco Edu Indonesia
                  </dd>
                </div>

                <div className="dossier-row">
                  <dt>Primary stack</dt>
                  <dd>PostgreSQL, Supabase, Python, Power BI, YOLOv8</dd>
                </div>
              </dl>

              <div className="dossier-links">
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dossier-link"
                >
                  <span>GitHub</span>
                  <ExternalIcon size={13} />
                </a>
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dossier-link"
                >
                  <span>LinkedIn</span>
                  <ExternalIcon size={13} />
                </a>
                <a href={`mailto:${contactInfo.email}`} className="dossier-link">
                  <span>Email</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <nav className="mobile-tabbar" aria-label="Primary mobile navigation">
        {mobileTabItems.map((tab) => {
          const Icon = TAB_ICONS[tab.icon];
          const isActive = tab.sections.includes(activeSection);

          return (
            <a
              key={tab.id}
              href={tab.href}
              className={isActive ? "tabbar-item active" : "tabbar-item"}
              aria-current={isActive ? "location" : undefined}
              onClick={closeDrawer}
            >
              <span className="tabbar-indicator" aria-hidden="true" />
              <Icon size={19} />
              <span className="tabbar-label">{tab.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
