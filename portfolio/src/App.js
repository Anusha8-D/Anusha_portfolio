import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/about";
import Projects from "./Components/Project";
import Skills from "./Components/skills";
import Contact from "./Components/contact";
import Chatbot from "./Components/Chatbot";

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [showContactModal, setShowContactModal] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onHireMe={() => setShowChatbot(true)}
      />

      {activeSection === "home" && <Hero onContact={() => setShowContactModal(true)} />}
      {activeSection === "about" && <About />}
      {activeSection === "projects" && <Projects />}
      {activeSection === "skills" && <Skills />}
      {activeSection === "contact" && <Contact />}

      {showContactModal && <Contact isModal={true} onClose={() => setShowContactModal(false)} /> }
      {showChatbot && <Chatbot onClose={() => setShowChatbot(false)} />}
    </>
  );
}

export default App;
