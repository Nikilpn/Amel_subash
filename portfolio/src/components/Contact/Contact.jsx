import "./Contact.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import SectionScene from "../SharedScene/SharedScene";
import ContactScene from "./ContactScene/ContactScene";

function Contact() {
  const [secRef, secClass] = useScrollReveal("up");
  const [cardRef, cardClass] = useScrollReveal("scale", 100);

  return (
    <section id="contact" className="contact" ref={secRef}>
      <SectionScene><ContactScene /></SectionScene>
      <div className="contact-overlay">
        <div className={`section-title ${secClass}`}>
          <h2>Contact Me</h2>
        </div>

        <div className="contact-container">
          <div className={`contact-card ${cardClass}`} ref={cardRef}>
            <h3>Get In Touch</h3>
            <p>
              I am actively seeking new opportunities in BIM Modeling, MEP coordination, and
              construction technology. Let's connect!
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <h4>Email</h4>
                <a href="mailto:amalsubash246@gmail.com">amalsubash246@gmail.com</a>
              </div>
              <div className="contact-item">
                <h4>Phone</h4>
                <a href="tel:+917034577690">+91 7034577690</a>
              </div>
              <div className="contact-item">
                <h4>Location</h4>
                <p>Panikkassery house, Karuvannur.p.o, Thrissur, 680711, Kerala</p>
              </div>
              <div className="contact-item">
                <h4>BIM ID</h4>
                <p>T6893960 (Valid till 25/07/2029)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
