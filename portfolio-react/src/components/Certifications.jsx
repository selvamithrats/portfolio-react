import React from "react";
import "./Certifications.css";

function Certifications() {
  return (
    <section id="certifications" className="cert-section">
      <h1 className="cert-title">Certifications</h1>

      <div className="cert-container">
        <div className="cert-card">
          <h2>🎯 Prompt Engineering for ChatGPT</h2>
          <p>Coursera — learned advanced prompt crafting for ChatGPT and AI tools.</p>
        </div>

        <div className="cert-card">
          <h2>🧠 Database and SQL for Data Science with Python</h2>
          <p>IBM — gained hands-on experience in SQL queries, joins, and database design.</p>
        </div>

        <div className="cert-card">
          <h2>💼 Oracle Autonomous Database Cloud 2025 Certified Professional</h2>
          <p>Oracle — validated knowledge of autonomous cloud databases and SQL optimization.</p>
        </div>

        <div className="cert-card">
          <h2>🤖 Introduction to Artificial Intelligence</h2>
          <p>IBM — learned the fundamentals of AI, including NLP and intelligent systems.</p>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
