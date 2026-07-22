import "./Projects.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import { projectsData } from "../../data/projects";
import SectionScene from "../SharedScene/SharedScene";
import ProjectsScene from "./ProjectsScene/ProjectsScene";

function Projects() {
  const [secRef, secClass] = useScrollReveal("up");

  return (
    <section id="projects" className="projects" ref={secRef}>
      <SectionScene><ProjectsScene /></SectionScene>
      <div className="projects-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>Projects</h2>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [ref, className] = useScrollReveal("scale", index * 200);

  return (
    <div className={`project-card ${className}`} ref={ref}>
      <div className="project-meta">
        <span className="project-institution">{project.institution}</span>
        <span className="project-period">{project.period}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.highlights && (
        <ul className="project-bullet-highlights">
          {project.highlights.map((highlight, hIdx) => (
            <li key={hIdx}>{highlight}</li>
          ))}
        </ul>
      )}
      <div className="project-tools">
        {project.tools.map((tool, tIdx) => (
          <span className="tool-tag" key={tIdx}>{tool}</span>
        ))}
      </div>
    </div>
  );
}

export default Projects;
