
import React from "react";
import "../Styles/Hero.css";

export default function Hero({ onContact }) {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <p className="hero-tagline fade-in-up" style={{ animationDelay: "0.1s" }}>
          Hey, I’m Anusha 👋
        </p>

        <h1 className="hero-title fade-in-up" style={{ animationDelay: "0.25s" }}>
          <span className="typewriter">I build websites that don’t just sit there — they respond, react, and feel alive.</span>
        </h1>

        <div className="hero-subtext fade-in-up" style={{ animationDelay: "0.45s" }}>
          <p>If it’s slow → I optimize it</p>
          <p>If it’s messy → I clean it</p>
          <p>If it’s confusing → I simplify it</p>
          <p>Because for me, frontend isn’t just code — it’s where logic meets creativity.</p>
          <p>I care about the small things: smooth interactions, clean layouts, and user experience that actually makes sense.</p>
        </div>

        <button className="hero-btn fade-in-up" style={{ animationDelay: "0.65s" }} onClick={onContact}>
          Get in Touch
        </button>
      </div>

      <div className="hero-right fade-in-up" style={{ animationDelay: "0.8s" }}>
        <div className="coder-emoji">👩‍💻</div>
      </div>
    </section>
  );
}