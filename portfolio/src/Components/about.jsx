import React, { useState } from "react";
import "../Styles/about.css";
import awardImage from "../assets/image001.png";

export default function About() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <section id="about" className="about">
      <h2>About Me</h2>

      <p>
        I am a frontend-focused Software Engineer with 2.7+ years of experience who loves turning complex problems into modular, maintainable code.
        Currently at CGI, I specialize in high-performance web applications and move fluidly between Angular and React ecosystems.
      </p>

      <p>
        Beyond just writing code, I care deeply about the "why" behind architecture. I architect applications from the ground up, mentor juniors on modular design, and reduce bug resolution time through strategic workflows.
        My focus is on delivering software that is future-proof and user-centric.
      </p>

      <div className="cards-container">
        <div className="about-card" onClick={() => setSelectedCard("experience")}>
          <h3>💼 Professional Experience</h3>
          <p>CGI | Software Engineer (Frontend – React & Angular)</p>
          <p className="subtitle">Aug 2023 – Present</p>
          <button className="view-btn">View Details</button>
        </div>

        <div className="about-card" onClick={() => setSelectedCard("awards")}>
          <h3>🏆 Rewards & Recognition</h3>
          <p>Bronze Award Winner</p>
          <p className="subtitle">Industry Recognition</p>
          <button className="view-btn">View Details</button>
        </div>
      </div>

      {/* EXPERIENCE MODAL */}
      {selectedCard === "experience" && (
        <div className="modal-overlay" onClick={() => setSelectedCard(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCard(null)}>✕</button>
            <h2>Professional Experience</h2>
            
            <h3>CGI | Software Engineer (Frontend – React & Angular)</h3>
            <p className="date">Aug 2023 – Present</p>

            <div className="experience-details">
              <h4>🔹 Dual-Stack Development & Architecture</h4>
              <p>Developed and maintained scalable, modular web applications using React.js and Angular 17, ensuring high performance and maintainability. Led migration of legacy React applications to modern Angular architecture, enabling seamless feature delivery with zero downtime. Designed reusable, framework-agnostic components and services, reducing feature development time by 30%.</p>

              <h4>🔹 Performance & Optimization</h4>
              <p>Improved application load time by 40% using techniques like code-splitting, lazy loading, and optimized state management. Enhanced rendering efficiency by 30% through optimized use of React Hooks and Angular lifecycle hooks. Implemented WCAG 2.1 accessibility standards, increasing usability and user engagement by 20%.</p>

              <h4>🔹 Leadership & Impact</h4>
              <p>Mentored junior developers on frontend best practices, modular architecture, and efficient workflows. Reduced bug resolution time by 40% through structured debugging strategies and breakpoint analysis. Increased team productivity by 35% by defining scalable architecture patterns and documenting workflows.</p>
            </div>

            <button onClick={() => setSelectedCard(null)} className="modal-btn">Close</button>
          </div>
        </div>
      )}

      {/* AWARDS MODAL */}
{selectedCard === "awards" && (
  <div className="modal-overlay" onClick={() => setSelectedCard(null)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={() => setSelectedCard(null)}>✕</button>
      
      <h2>Rewards & Recognition</h2>

      <div className="awards-grid">
        <div className="award-item bronze">
          <div className="award-icon">🏆</div>
          <h4>Bronze Award</h4>

          <p className="award-desc">
            Recognized for outstanding contribution in developing scalable frontend solutions 
            using React and Angular. Delivered high-performance applications, reduced bug 
            resolution time, and consistently supported team productivity through efficient 
            workflows and mentoring.Received it 2times with in time period of 6months.
          </p>

          {/* <a
            href="/certificates/bronze-award.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="cert-btn"
          >
            Download Certificate
          </a> */}
        </div>
      </div>

      <button onClick={() => setSelectedCard(null)} className="modal-btn">Close</button>
    </div>
  </div>
)}
    </section>
  );
}