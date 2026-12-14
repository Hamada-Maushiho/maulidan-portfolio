import "./About.css";

function About() {
  return (
    <section id="about" className="about section-container" aria-labelledby="about-heading">
      <div className="section-header">
        <span className="section-index">01 / ABOUT</span>
        <span className="section-kicker">Background</span>
      </div>

      <div className="about-layout">
        <div className="about-lead">
          <h2 id="about-heading" className="about-heading">
            Curious by nature. Driven by{" "}
            <span className="about-heading-muted">possibilities.</span>
          </h2>
          <a href="#contact" className="about-cta">
            Send a message
          </a>
        </div>

        <div className="about-prose">
          <p>
            I&apos;m an Informatics graduate with a strong interest in data,
            technology, and business. I enjoy exploring how different
            disciplines connect and how technology can turn complex challenges
            into practical solutions.
          </p>

          <p>
            My experience spans database management, data analytics, and machine
            learning. I enjoy working with data, understanding problems, and
            developing solutions that create meaningful value.
          </p>

          <p>
            I believe in continuous learning, thoughtful problem-solving, and
            staying curious about opportunities across different fields.
          </p>
        </div>
      </div>

      <dl className="about-facts">
        <div className="about-fact">
          <dt>Education</dt>
          <dd className="about-fact-value">Bachelor of Informatics</dd>
          <dd className="about-fact-sub">Universitas AMIKOM Yogyakarta</dd>
        </div>

        <div className="about-fact">
          <dt>Academic performance</dt>
          <dd className="about-fact-value">GPA 3.89 / 4.00</dd>
          <dd className="about-fact-sub">Graduated &middot; October 2026</dd>
        </div>

        <div className="about-fact">
          <dt>Based in</dt>
          <dd className="about-fact-value">Jakarta, Indonesia</dd>
          <dd className="about-fact-sub">GMT+7</dd>
        </div>
      </dl>
    </section>
  );
}

export default About;
