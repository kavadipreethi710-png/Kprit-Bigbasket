import React, { useState } from "react";
import "./ContactUs.css";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      <div className="contact-heading">
        <h1>📞 Contact Us</h1>
        <p>We are always happy to help you!</p>
      </div>

      <div className="contact-container">

        <div className="contact-details">
          <h2>Get In Touch</h2>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Our Address</h3>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone Number</h3>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h3>Email Address</h3>
              <p>support@bigbasketdemo.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🕒</span>
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Sunday: 9 AM - 9 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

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
              placeholder="Write Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">SEND MESSAGE</button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default ContactUs;