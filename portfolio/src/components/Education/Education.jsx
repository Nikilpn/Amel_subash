import "./Education.css";
import useScrollReveal from "../../hooks/useScrollReveal";

function Education() {
  const [secRef, secClass] = useScrollReveal("up");
  const [card1Ref, card1Class] = useScrollReveal("up", 100);
  const [card2Ref, card2Class] = useScrollReveal("up", 200);
  const [card3Ref, card3Class] = useScrollReveal("up", 300);

  return (
    <section id="education" className="education" ref={secRef}>
      <div className="education-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>Education</h2>
        </div>

        <div className="education-grid">
          <div className={`education-card ${card1Class}`} ref={card1Ref}>
            <div className="education-header">
              <h3>Advanced Training in BIM – MEP</h3>
              <span className="education-date">Oct 2024 – Nov 2024</span>
            </div>
            <p className="education-institution">Intellect BIM Training Center, Kochi</p>
            <p className="education-courses">
              <strong>Focus:</strong> Mechanical, Electrical, Plumbing (MEP) — hands-on training in
              Autodesk Revit MEP, Navisworks Manage, clash detection, and BIM coordination workflows.
            </p>
          </div>

          <div className={`education-card ${card2Class}`} ref={card2Ref}>
            <div className="education-header">
              <h3>B.Tech. Mechanical Engineering</h3>
              <span className="education-date">2019 – 2023</span>
            </div>
            <p className="education-institution">Ponnaiyah Ramajayam Institute of Science & Technology (PRIST), Thanjavur</p>
            <p className="education-activity"><strong>CGPA:</strong> 6.9</p>
          </div>

          <div className={`education-card ${card3Class}`} ref={card3Ref}>
            <div className="education-header">
              <h3>Plus Two – Bio Science</h3>
              <span className="education-date">2015 – 2017</span>
            </div>
            <p className="education-institution">National Higher Secondary School, Irinjalakuda</p>
            <p className="education-activity"><strong>Percentage:</strong> 72%</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
