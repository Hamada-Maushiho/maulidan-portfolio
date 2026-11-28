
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

import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  // Apply selected theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Close mobile menu with Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navigation = [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <div className="portfolio" id="top">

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
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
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
            title={
              theme === "light"
                ? "Dark mode"
                : "Light mode"
            }
          >
            {theme === "light" ? (
              <Moon size={19} />
            ) : (
              <Sun size={19} />
            )}
          </button>

          {/* CONTACT BUTTON */}
          <a href="#contact" className="nav-contact">
            Let's talk
            <ArrowUpRight size={16} />
          </a>

          {/* MOBILE MENU */}
          <button
            type="button"
            className="mobile-menu"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main>

        {/* HERO */}
        <section className="hero section-container">

          <div className="hero-topline">

            <span className="availability">
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </span>

            <span className="hero-location">
              INDONESIA · GMT+7
            </span>

          </div>

          <div className="hero-content">

            <p className="eyebrow">
              HELLO, I'M MAULIDAN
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
                A multidisciplinary enthusiast exploring the
                intersection of data, business, technology,
                and creative problem-solving.
              </p>

              <a href="#about" className="explore-link">
                Explore my work
                <ArrowDown size={17} />
              </a>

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
    </div>
  );
}

export default App;
