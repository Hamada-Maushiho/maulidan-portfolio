import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about section-container">
      <div className="section-heading">
        <span className="section-number">01 / ABOUT</span>
        <span className="section-label">GET TO KNOW ME</span>
      </div>

      <div className="about-content">
        <div className="about-intro">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>

          <h2>
            Curious by nature.
            <br />
            Driven by <span>possibilities.</span>
          </h2>
        </div>

        <div className="about-description">
          <p>
            I&apos;m an Informatics graduate with a strong interest in data,
            technology, and business. I enjoy exploring how different
            disciplines connect and how technology can turn complex challenges
            into practical solutions.
          </p>

          <p>
            My experience spans database management, data analytics, and
            machine learning. I enjoy working with data, understanding problems,
            and developing solutions that create meaningful value.
          </p>

          <p>
            I believe in continuous learning, thoughtful problem-solving, and
            staying curious about opportunities across different fields.
          </p>

          <a href="#contact" className="text-link">
            Let&apos;s connect <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="about-facts">
        <div className="about-fact">
          <GraduationCap size={20} aria-hidden="true" />
          <div>
            <span>EDUCATION</span>
            <strong>Bachelor of Informatics</strong>
            <p>Universitas AMIKOM Yogyakarta</p>
          </div>
        </div>

        <div className="about-fact">
          <span className="fact-number" aria-hidden="true">
            3.89
          </span>
          <div>
            <span>ACADEMIC PERFORMANCE</span>
            <strong>GPA 3.89 / 4.00</strong>
            <p>Graduated · October 2026</p>
          </div>
        </div>

        <div className="about-fact">
          <MapPin size={20} aria-hidden="true" />
          <div>
            <span>BASED IN</span>
            <strong>Jakarta, Indonesia</strong>
            <p>GMT+7</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
