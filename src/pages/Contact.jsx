import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-inner">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-sub">
          ANY QUESTION OR REMARKS ? JUST WRITE A MESSAGE
        </p>

        <div className="contact-card">
          <div className="inputs-row">
            {/* Left side - Name */}
            <div className="col-left">
              <label className="email-label">Your Name:</label>
              <input
                type="text"
                placeholder="Your Name"
                className="contact-input"
              />
            </div>

            {/* Right side - Email */}
            <div className="col-right">
              <label className="email-label">Your Email:</label>
              <input
                type="email"
                placeholder="Your Email"
                className="contact-input"
              />
            </div>
          </div>

          {/* Message area */}
          <div className="message-box">
            <label className="email-label">Message:</label>
            <textarea
              className="contact-textarea"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* Submit button */}
          <button className="contact-submit">Submit</button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
