import React from "react";

function Contact() {
  return (
    <div className="container my-5 section-surface info-block" id="contact">
      <h2 className="fw-bold text-success">Contact Us</h2>
      <input className="form-control mb-2 contact-input" placeholder="Your Name" />
      <input className="form-control mb-2 contact-input" placeholder="Your Email" />
      <textarea
        className="form-control mb-2 contact-input"
        placeholder="Your Message"
      ></textarea>
      <button className="btn landing-btn-primary">Send Message</button>
    </div>
  );
}

export default Contact;
