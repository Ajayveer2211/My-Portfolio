import React, { useState } from "react";
import emailjs from "emailjs-com";
import "./Contact.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Replace these with your EmailJS credentials
    const serviceID = "service_f6vlo9j";
    const templateID = "template_w1mmz1j";
    const userID = "almItphamU5-Ma69O";

    emailjs.send(serviceID, templateID, formData, userID)
      .then((response) => {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((err) => {
        setStatus("Failed to send message, please try again.");
      });
  };

  return (
    <section id="contact">
    <section className="contact-form-section">
        <h2 className="contact-title"> <span>Contact</span>Me</h2>
        <h2>Your thoughts and questions are always welcome!</h2>
      <h2>Just Send A Message</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send Message</button>
      </form>
      {status && <p className="status-message">{status}</p>}
    </section>
    </section>
  );
};

export default ContactForm;
