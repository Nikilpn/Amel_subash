import "./Skills.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import { skillsData } from "../../data/skills";
import SectionScene from "../SharedScene/SharedScene";
import SkillsScene from "./SkillsScene/SkillsScene";

function Skills() {
  const [secRef, secClass] = useScrollReveal("up");
  const [sect1Ref, sect1Class] = useScrollReveal("up", 100);
  const [sect2Ref, sect2Class] = useScrollReveal("up", 200);
  const [sect3Ref, sect3Class] = useScrollReveal("up", 300);
  const [sect4Ref, sect4Class] = useScrollReveal("up", 400);
  const [sect5Ref, sect5Class] = useScrollReveal("up", 500);

  return (
    <section id="skills" className="skills" ref={secRef}>
      <SectionScene><SkillsScene /></SectionScene>
      <div className="skills-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>Skills</h2>
        </div>

        <div className="skills-container">
          <div className={`skills-section ${sect1Class}`} ref={sect1Ref}>
            <h3>BIM Software & Tools</h3>
            <div className="skills-grid">
              {skillsData.software.map((skill, index) => (
                <div className="skill-card" key={index}>{skill}</div>
              ))}
            </div>
          </div>

          <div className={`skills-section ${sect2Class}`} ref={sect2Ref}>
            <h3>MEP Systems & Expertise</h3>
            <div className="skills-grid">
              {skillsData.equipment.map((skill, index) => (
                <div className="skill-card" key={index}>{skill}</div>
              ))}
            </div>
          </div>

          <div className={`skills-section ${sect3Class}`} ref={sect3Ref}>
            <h3>Professional Skills</h3>
            <div className="skills-grid">
              {skillsData.professional.map((skill, index) => (
                <div className="skill-card" key={index}>{skill}</div>
              ))}
            </div>
          </div>

          <div className={`skills-section ${sect4Class}`} ref={sect4Ref}>
            <h3>Programming</h3>
            <div className="skills-grid">
              {skillsData.programming.map((skill, index) => (
                <div className="skill-card" key={index}>{skill}</div>
              ))}
            </div>
          </div>

          <div className={`skills-section languages-section ${sect5Class}`} ref={sect5Ref}>
            <h3>Languages</h3>
            <div className="languages-grid">
              {skillsData.languages.map((lang, index) => (
                <div className="lang-card" key={index}>
                  <span className="lang-name">{lang.name}</span>
                  <span className="lang-level">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
