import React from "react";
import "./About.css";
import aboutImage from "../assets/porfolio_image.jpg"; // ✅ use your same image

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        <h1>ABOUT.</h1>
        <h3>I’m passionate about innovation and driven by impact.</h3>
        <p>
          I'm a dedicated and curious individual who loves creating efficient,
          user-friendly, and visually appealing applications. I enjoy
          transforming complex ideas into real-world solutions using Python,
          SQL, and modern web technologies like React.
        </p>
        <p>
          My goal is to continuously grow as a developer and designer —
          blending creativity with technology to build meaningful digital
          experiences. I’m always excited to explore new tools, learn emerging
          technologies, and contribute to impactful projects.
        </p>
      </div>

      <div className="about-image">
        <img src={aboutImage} alt="Selvamithra" />
      </div>
    </section>
  );
}

export default About;
