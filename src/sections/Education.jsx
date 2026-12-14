import "./Education.css";

const EDUCATION_HIGHLIGHTS = [
  {
    label: "Academic recognition",
    title: "AMIKOM Yogyakarta Scholarship",
    detail: "Scholarship recipient · 2021 and 2022",
  },
  {
    label: "Competition achievement",
    title: "1st Place: Web Programming Frontend",
    detail: "AMIKOM Computer Club (AMCC) · 2021",
  },
  {
    label: "Final project",
    title:
      "Implementation of Object Detection for Smoking Activity in Public Spaces Using the YOLO Algorithm",
    detail: "Undergraduate thesis",
  },
];

function Education() {
  return (
    <section
      id="education"
      className="education section-container"
      aria-labelledby="education-heading"
    >
      <div className="section-header">
        <span className="section-index">05 / EDUCATION</span>
        <span className="section-kicker">Academic Background</span>
      </div>

      <article className="education-sheet">
        <div className="education-sheet-top">
          <span>Undergraduate education</span>
          <span>2020 - 2026</span>
        </div>

        <div className="education-hero-row">
          <div className="education-identity">
            <h2 id="education-heading">Universitas AMIKOM Yogyakarta</h2>
            <p className="education-degree">Bachelor of Informatics</p>
            <p className="education-location">Yogyakarta, Indonesia</p>
          </div>

          <div className="education-gpa-block">
            <span className="education-gpa-label">Overall GPA</span>
            <p className="education-gpa-score">
              3.89 <span>/ 4.00</span>
            </p>
          </div>
        </div>

        <ul className="education-highlights">
          {EDUCATION_HIGHLIGHTS.map((item) => (
            <li className="education-highlight-row" key={item.title}>
              <span className="highlight-label">{item.label}</span>
              <div className="highlight-body">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}

export default Education;
