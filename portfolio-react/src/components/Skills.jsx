import React from "react";
import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h1 className="skills-title">Technical Skills</h1>

      <div className="skills-container">
        <div className="skill-card">
          <h2>💻 Programming</h2>
          <p>
            Python (Core, Tkinter, OOP, CRUD, Exception Handling), 
            SQL (MySQL, SQLite)
          </p>
        </div>

        <div className="skill-card">
          <h2>🌐 Web Development</h2>
          <p>
            HTML, CSS, and basic REST API integration for frontend and backend
            communication.
          </p>
        </div>

        <div className="skill-card">
          <h2>📊 Data Handling & Analysis</h2>
          <p>
            Microsoft Excel for data cleaning, analysis, and visualization of business insights.
          </p>
        </div>

        <div className="skill-card">
          <h2>🛠️ Tools & Concepts</h2>
          <p>
            Git & GitHub (Version Control), debugging, and problem-solving
            using algorithmic approaches.
          </p>
        </div>

        <div className="skill-card">
          <h2>🐍 Python Libraries</h2>
          <p>Pandas (basic data manipulation, reading/writing files).</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
