
import {
  GraduationCap,
  Award,
  Trophy,
  CalendarDays,
  MapPin,
} from "lucide-react";

import "./Education.css";

function Education() {
  return (
    <section
      id="education"
      className="education section-container"
    >
      <div className="section-heading">
        <span className="section-number">
          05 / EDUCATION
        </span>

        <span className="section-label">
          ACADEMIC BACKGROUND
        </span>
      </div>

      <div className="education-intro">
        <div>
          <p className="eyebrow">
            EDUCATION & ACHIEVEMENTS
          </p>

          <h2>
            Building knowledge,
            <br />
            <span>shaping perspectives.</span>
          </h2>
        </div>

        <p>
          My academic journey has provided a foundation
          in informatics, analytical thinking, and
          technology-driven problem-solving.
        </p>
      </div>

      <article className="education-card">
        <div className="education-card-top">
          <span className="education-type">
            UNDERGRADUATE EDUCATION
          </span>

          <span className="education-period">
            2020 — 2026
          </span>
        </div>

        <div className="education-main">
          <div className="education-icon">
            <GraduationCap
              size={29}
              strokeWidth={1.5}
            />
          </div>

          <div className="education-details">
            <h3>Universitas AMIKOM Yogyakarta</h3>

            <p>Bachelor of Informatics</p>

            <div className="education-location">
              <MapPin size={13} />
              <span>Yogyakarta, Indonesia</span>
            </div>
          </div>
        </div>

        <div className="education-gpa">
          <span>OVERALL GPA</span>

          <strong>
            3.89 <small>/ 4.00</small>
          </strong>
        </div>

        <div className="education-highlights">
          <div className="education-highlight">
            <div className="education-highlight-icon">
              <Award size={19} strokeWidth={1.6} />
            </div>

            <div className="education-highlight-content">
              <span>ACADEMIC RECOGNITION</span>

              <h4>AMIKOM Yogyakarta Scholarship</h4>

              <p>
                Scholarship recipient · 2021 and 2022
              </p>
            </div>
          </div>

          <div className="education-highlight">
            <div className="education-highlight-icon">
              <Trophy size={19} strokeWidth={1.6} />
            </div>

            <div className="education-highlight-content">
              <span>COMPETITION ACHIEVEMENT</span>

              <h4>
                1st Place — Web Programming Frontend
              </h4>

              <p>
                AMIKOM Computer Club (AMCC) · 2021
              </p>
            </div>
          </div>

          <div className="education-highlight">
            <div className="education-highlight-icon">
              <CalendarDays
                size={19}
                strokeWidth={1.6}
              />
            </div>

            <div className="education-highlight-content">
              <span>FINAL PROJECT</span>

              <h4>
                Implementation of Object Detection for
                Smoking Activity in Public Spaces Using
                the YOLO Algorithm
              </h4>

              <p>Undergraduate thesis</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

export default Education;
