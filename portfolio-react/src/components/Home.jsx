import React from "react";
import "./Home.css";
import profileImage from "../assets/porfolio_image.jpg"; // ✅ Correct image path

function Home() {
  return (
    <section className="home-section">
      {/* Left Side: Text Content */}
      <div className="home-content">
        <h2>
          Hi, I'm <span>Selvamithra Sasikumar</span> 👋
        </h2>
        <h1>Software Engineer & Web Developer</h1>
        <p>
          Passionate about building beautiful and efficient applications using
          Python, React, and modern web technologies. I love solving problems
          and creating impactful digital experiences.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn-primary">
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            Hire Me
          </a>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="home-image">
        <img src={profileImage} alt="Selvamithra" />
      </div>
    </section>
  );
}

export default Home;
