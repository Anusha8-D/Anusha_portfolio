import React, { useState, useRef, useEffect } from "react";
import "../Styles/Chatbot.css";

export default function Chatbot({ onClose }) {
  const [messages, setMessages] = useState([
    {
      text: "Hi! I'm Anusha's AI assistant. How can I help you today?",
      sender: "bot",
      suggestions: ["What technologies does Anusha work with?", "Tell me about her experience", "How can I contact Anusha?", "Is she looking for full-time roles?"]
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const botResponses = {
    "hire": "Great! Anusha is currently looking for full-time opportunities. She specializes in React, Angular, and modern frontend development. Would you like me to help you get in touch?",
    "experience": "Anusha has 2.7+ years of experience as a Frontend Engineer at CGI in Bangalore. She completed her BTech from IIIT BBSR in 2023. She's worked on scalable web applications, performance optimization, and team leadership. She excels in React, Angular, and modular architecture.",
    "skills": "Anusha's technical skills include: React.js, Angular, JavaScript, TypeScript, MongoDB, Quality Assurance, Writing Test Cases, Debugging, and Responsive UI development. She's also experienced in performance optimization and WCAG accessibility standards.",
    "technologies": "Anusha works with: React.js, Angular, JavaScript, TypeScript, MongoDB,  Quality Assurance, Writing Test Cases, Debugging, and Responsive UI development.",
    "projects": "Anusha has worked on enterprise-level projects including automation dashboards and recovery systems. She focuses on creating modular, maintainable code with excellent user experience.",
    "contact": "You can reach Anusha at: 📧 Email: anushapatnaik882000@gmail.com | 📱 Phone: +91 8144948825 | 💼 LinkedIn: [Connect with Anusha](https://www.linkedin.com/in/anusha-d-991122200/) | 📄 Resume: Available upon request",
    "email": "Anusha's email address is: anushapatnaik882000@gmail.com",
    "phone": "Anusha's contact number is: +91 8144948825",
    "linkedin": "You can connect with Anusha on LinkedIn: https://www.linkedin.com/in/anusha-d-991122200/",
    "resume": "Anusha's resume is available upon request. Please contact her directly at anushapatnaik882000@gmail.com to request her resume.",
    "personal": "Anusha was born on August 8, 2000, and hails from Jatni, Odisha. She speaks Hindi, English, Odia, and Telugu fluently.",
    "dob": "Anusha was born on August 8, 2000.",
    "hometown": "Anusha is from Jatni,Khurda Road Odisha.",
    "languages": "Anusha speaks Hindi, English, Odia, and Telugu fluently.",
    "location": "Anusha is currently working at CGI in Bangalore.",
    "availability": "Anusha is currently looking for full-time job opportunities. She has a 60days notice period at her current position at CGI Bangalore.",
    "default": "I'd be happy to help! You can ask me about Anusha's experience, skills, technologies, contact details, or availability for full-time positions. Or I can help you get in touch with her directly."
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    if (message.includes("hire") || message.includes("work")) {
      return botResponses.hire;
    } else if (message.includes("experience") || message.includes("background")) {
      return botResponses.experience;
    } else if (message.includes("skill") || message.includes("technologies") || message.includes("tech")) {
      return botResponses.skills;
    } else if (message.includes("project")) {
      return botResponses.projects;
    } else if (message.includes("contact") || message.includes("reach")) {
      return botResponses.contact;
    } else if (message.includes("email")) {
      return botResponses.email;
    } else if (message.includes("phone") || message.includes("number")) {
      return botResponses.phone;
    } else if (message.includes("linkedin")) {
      return botResponses.linkedin;
    } else if (message.includes("resume") || message.includes("cv")) {
      return botResponses.resume;
    } else if (message.includes("personal") || message.includes("about") || message.includes("background")) {
      return botResponses.personal;
    } else if (message.includes("dob") || message.includes("birth") || message.includes("age")) {
      return botResponses.dob;
    } else if (message.includes("hometown") || message.includes("from") || message.includes("odisha")) {
      return botResponses.hometown;
    } else if (message.includes("language") || message.includes("speak")) {
      return botResponses.languages;
    } else if (message.includes("location") || message.includes("bangalore") || message.includes("cgi")) {
      return botResponses.location;
    } else if (message.includes("available") || message.includes("free")) {
      return botResponses.availability;
    } else {
      return botResponses.default;
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const userMessage = { text: suggestion, sender: "user" };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const botMessage = { text: getBotResponse(suggestion), sender: "bot" };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleSend = () => {
    if (input.trim() === "") return;

    const userMessage = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const botMessage = { text: getBotResponse(input), sender: "bot" };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="chatbot-overlay" onClick={onClose}>
      <div className="chatbot-modal" onClick={(e) => e.stopPropagation()}>
        <div className="chatbot-header">
          <h3>💬 Chat with Anusha's Assistant</h3>
          <button className="chatbot-close" onClick={onClose}>✕</button>
        </div>

        <div className="chatbot-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="message-content">{msg.text}</div>
              {msg.suggestions && (
                <div className="suggestions">
                  {msg.suggestions.map((suggestion, sIndex) => (
                    <button
                      key={sIndex}
                      className="suggestion-btn"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chatbot-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about hiring Anusha..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}