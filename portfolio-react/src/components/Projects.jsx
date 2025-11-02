import React from "react";
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h1 className="projects-title">Projects</h1>

      <div className="projects-container">

        {/* Employee Management System */}
        <div className="project-card">
          <h2>👩‍💼 Employee Management System</h2>
          <p>
            A desktop-based CRUD application built using <b>Python (Tkinter)</b> and <b>MySQL</b>.
            It allows administrators to add, update, search, and delete employee records efficiently.
          </p>
          <ul>
            <li>✔ GUI built with Tkinter</li>
            <li>✔ Backend connected with MySQL</li>
            <li>✔ Includes form validation & user-friendly alerts</li>
          </ul>
          <div className="project-links">
            <a href="https://github.com/selvamithrats/Employee-Management-System" target="_blank">
              🔗 View on GitHub
            </a>
          </div>
        </div>

        {/* Personal Portfolio */}
        <div className="project-card">
          <h2>🌐 Personal Portfolio Website</h2>
          <p>
            A responsive portfolio built using <b>React, HTML, and CSS</b> to showcase my skills, certifications,
            and projects with smooth navigation and a modern UI design.
          </p>
          <ul>
            <li>✔ Developed using React components</li>
            <li>✔ Fully responsive layout</li>
            <li>✔ Clean and minimal user interface</li>
          </ul>
          <div className="project-links">
            <a href="https://github.com/selvamithrats" target="_blank">
              🔗 View on GitHub
            </a>
          </div>
        </div>

        

      </div>
    </section>
  );
}

export default Projects;
