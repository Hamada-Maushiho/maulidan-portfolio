import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";

import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Education from "./sections/Education.jsx";
import Certifications from "./sections/Certifications.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { navigationItems } from "./data/profile";

import "./App.css";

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
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Apply and persist selected theme + sync browser theme-color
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
      // Ignore storage write errors.
    }
  }, [theme]);

  // Close mobile menu on Escape or when resizing to desktop width
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  // Track active section for navbar indicator
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;

    const sectionElements = navigationItems
      .map((item) => document.getElementById(item.id))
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
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <div className="portfolio" id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* NAVIGATION */}
      <header className="navbar">
        <a
          href="#top"
          className="brand"
          aria-label="Maulidan home"
          onClick={closeMenu}
        >
          M<span>.</span>
        </a>

        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "location" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            );
          })}

          <a
            href="#contact"
            className="nav-mobile-contact"
            onClick={closeMenu}
          >
            Let&apos;s talk
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>

        <div className="nav-actions">
          {/* THEME TOGGLE */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? (
              <Moon size={19} aria-hidden="true" />
            ) : (
              <Sun size={19} aria-hidden="true" />
            )}
          </button>

          {/* CONTACT BUTTON */}
          <a href="#contact" className="nav-contact">
            Let&apos;s talk
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          {/* MOBILE MENU */}
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}

      {/* MAIN CONTENT */}
      <main id="main-content">
        {/* HERO */}
        <section className="hero section-container">
          <div className="hero-topline">
            <span className="availability">
              <span className="status-dot" aria-hidden="true" />
              OPEN TO OPPORTUNITIES
            </span>

            <span className="hero-location">INDONESIA · GMT+7</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">
              HELLO, I&apos;M MAULIDAN — DATA, DATABASE &amp; ML
            </p>

            <h1>
              Turning ideas
              <br />
              into <span>meaningful</span>
              <br />
              solutions.
            </h1>

            <div className="hero-bottom">
              <p className="hero-description">
                Informatics graduate focused on data analytics, relational
                database management, and machine learning — building structured
                systems that turn complex data into clear decisions.
              </p>

              <div className="hero-cta-group">
                <a href="#projects" className="explore-link">
                  Explore my work
                  <ArrowDown size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PORTFOLIO SECTIONS */}
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
