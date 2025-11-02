import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h1 className="contact-title">Contact Me</h1>
      <p className="contact-intro">
        Let’s connect! I’m always open to discussing new opportunities, collaborations, or just chatting about tech.
      </p>

      <div className="contact-info">
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:mithra15517@gmail.com">mithra15517@gmail.com</a>
        </p>

        <p>
          <strong>GitHub:</strong>{" "}
          <a href="https://github.com/selvamithrats" target="_blank" rel="noreferrer">
            github.com/selvamithrats
          </a>
        </p>
      </div>

     
    </section>
  );
}

export default Contact;
