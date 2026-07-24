import "./About.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import SectionScene from "../SharedScene/SharedScene";
import AboutScene from "./AboutScene/AboutScene";

function About() {
  const [secRef, secClass] = useScrollReveal("up");
  const [p1Ref, p1Class] = useScrollReveal("up", 100);
  const [p2Ref, p2Class] = useScrollReveal("up", 200);

  return (
    <section id="about" className="about" ref={secRef}>
      <SectionScene><AboutScene /></SectionScene>
      <div className="about-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>About Me</h2>
        </div>

        <div className="about-content">
          <p className={p1Class} ref={p1Ref}>
            Aspiring to build a strong career in Building Information Modeling (BIM), I am seeking a position
            within the Architecture, Engineering, and Construction (AEC) industry where I can contribute to
            optimizing project workflows through the integration of BIM methodologies and emerging technologies.
            As an engineer, I aim to grow professionally, enhance my technical skills, and apply my knowledge
            to drive innovation and success for the organization.
          </p>

          <p className={p2Class} ref={p2Ref}>
            Currently working as a <strong>BIM MEP Modeler & Coordinator</strong> at Prompt Engineering Consulting Services,
            Thrissur, Kerala, with expertise in Autodesk Revit, Navisworks Manage, AutoCAD, McQuay Duct Sizer,
            Bluebeam, BIM 360, and ACC. I have GCC project experience and am well-versed in Dubai Building Codes,
            Dubai Civil Defense, BIM Standards, and BIM Workflows including BIM Execution Plans, MIDP & TIDP.
          </p>

          <div className="about-highlights">
            <div className="highlight-item reveal-up revealed">
              <span className="highlight-icon">🏗️</span>
              <h4>MEP Modeling</h4>
              <p>Proficient in PHE, HVAC, Fire Fighting, Gas Piping & Containment modeling</p>
            </div>
            <div className="highlight-item reveal-up revealed">
              <span className="highlight-icon">📐</span>
              <h4>BIM Expertise</h4>
              <p>Revit, Navisworks, BIM 360, ACC — experienced across all LODs up to 500</p>
            </div>
            <div className="highlight-item reveal-up revealed">
              <span className="highlight-icon">🌍</span>
              <h4>GCC Projects</h4>
              <p>Worked on major Middle East projects including hotels, hospitals & towers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
