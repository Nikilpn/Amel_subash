import "./Hero.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import Scene3D from "./Scene3D/Scene3D";

function Hero() {
  const [contentRef, contentClass] = useScrollReveal("up");

  return (
    <section id="home" className="hero">
      <div className="hero-scene">
        <Scene3D />
      </div>
      <div className={`hero-content ${contentClass}`} ref={contentRef}>
        <h1>
          Hi, I'm <span>Amel Subash</span>
        </h1>

        <h2>
          MEP Modeler
        </h2>

        <p>
          Aspiring to build a strong career in Building Information Modeling (BIM), I am seeking a position
          within the Architecture, Engineering, and Construction (AEC) industry where I can contribute to
          optimizing project workflows through the integration of BIM methodologies and emerging technologies.
        </p>

        <div className="hero-details">
          <div className="hero-detail-item">
            <span className="detail-icon">✉</span>
            <span>amalsubash246@gmail.com</span>
          </div>
          <div className="hero-detail-item">
            <span className="detail-icon">📞</span>
            <span>7034577690</span>
          </div>
          <div className="hero-detail-item">
            <span className="detail-icon">📍</span>
            <span>Thrissur, Kerala</span>
          </div>
        </div>

        <div className="hero-buttons">
          <a
            href="/Amel_Subash.pdf"
            download="Amel_Subash_Resume.pdf"
            className="hero-link"
          >
            <button>
              Download Resume
            </button>
          </a>

          <a
            href="#projects"
            className="hero-link"
          >
            <button className="outline-btn">
              View Projects
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
