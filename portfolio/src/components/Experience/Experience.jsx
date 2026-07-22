import "./Experience.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import { experienceData } from "../../data/experience";
import SectionScene from "../SharedScene/SharedScene";
import ExperienceScene from "./ExperienceScene/ExperienceScene";

function Experience() {
  const [secRef, secClass] = useScrollReveal("up");

  return (
    <section id="experience" className="experience" ref={secRef}>
      <SectionScene><ExperienceScene /></SectionScene>
      <div className="experience-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>Experience</h2>
        </div>

        <div className="experience-timeline">
          {experienceData.map((job, index) => (
            <ExperienceCard key={index} job={job} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ job, index }) {
  const [ref, className] = useScrollReveal("left", index * 150);

  return (
    <div className={`experience-card ${className}`} ref={ref}>
      <div className="experience-header">
        <h3>{job.role}</h3>
        <span className="experience-duration">{job.period}</span>
      </div>
      <div className="experience-sub">
        <h4>{job.company}</h4>
        {job.location && <span className="experience-location">{job.location}</span>}
      </div>
      <ul className="experience-highlights">
        {job.highlights.map((highlight, idx) => (
          <li key={idx}>{highlight}</li>
        ))}
      </ul>
    </div>
  );
}

export default Experience;
