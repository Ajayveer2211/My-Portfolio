import React from "react";
import "./Contact.css";
import { FaLinkedin, FaInstagram, FaFacebook, FaTwitter, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <footer className="contact-section">
      
      <p className="contact-subtitle">
        Feel free to reach out to me on social platforms or via email. Let’s build something amazing together!
      </p>

      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/ajayveer-singh153" // replace with your profile
          target="_blank"
          rel="noopener noreferrer"
          className="contact-icon linkedin"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.instagram.com/im_ajaythakur153"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-icon instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://www.facebook.com/yourprofile"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-icon facebook"
        >
          <FaFacebook />
        </a>
        <a
          href="https://x.com/ajayveersi68311?s=11"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-icon twitter"
        >
          <FaTwitter />
        </a>
        <a
          href="mailto:ajayveer.invertis@gmail.com"
          className="contact-icon email"
        >
          <FaEnvelope />
        </a>
      </div>
      <p className="footer-copy">&copy; {new Date().getFullYear()} Ajayveer Singh. All rights reserved.</p>
      
    </footer>
  );
};

export default Contact;
