
import React, { useState } from "react";
import "../Styles/contact.css";

export default function Contact({ isModal = false, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Using FormSubmit - free service, no API keys needed
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);
      formDataToSend.append('_captcha', 'false'); // Disable captcha
      formDataToSend.append('_template', 'table'); // Nice email format

      const response = await fetch('https://formsubmit.co/anushapatnaik882000@gmail.com', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('FormSubmit error:', error);
      // Fallback to mailto if FormSubmit fails
      const subject = encodeURIComponent(formData.subject || "Contact from Portfolio");
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:anushapatnaik882000@gmail.com?subject=${subject}&body=${body}`;
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (isModal) {
    return (
      <div className="contact-modal-overlay" onClick={onClose}>
        <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-modal" onClick={onClose}>✕</button>
          <h2>Get in Touch</h2>
          <p className="contact-description">
            Have a project in mind, a question, or just want to say hi? Feel free to reach out.
            If there's something where I can contribute, I'm ready to jump in and make it better.
          </p>

          {!submitted ? (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required />
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" rows="6" required />
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          ) : (
            <div className="contact-success">
              <h3>I got your mail, Thank you!</h3>
              <p>In case you'd like to keep my details handy, sharing them here:</p>
              <p>Email: anushapatnaik882000@gmail.com</p>
              <button onClick={onClose} className="submit-btn">Close</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>
      <p>Email: anushapatnaik882000@gmail.com</p>
      <p>Location: Bangalore, India</p>
    </section>
  );
}
