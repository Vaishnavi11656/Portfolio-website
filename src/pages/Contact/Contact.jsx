import { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const [status, setStatus] = useState("IDLE"); // IDLE, SENDING, SUCCESS, ERROR

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("SENDING");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mwvavowz", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus("SUCCESS");
        form.reset();
      } else {
        setStatus("ERROR");
      }
    } catch (error) {
      setStatus("ERROR");
    }
  };

  return (
    <div className="contact" id="contact">

      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p>
            If you want to work together or have any question,
            feel free to contact me.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon" />
            <span>vvaish116@gmail.com</span>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" />
            <span>India</span>
          </div>

          <div className="info-item">
            <FaGithub className="contact-icon" />
            <a href="https://github.com/Vaishnavi11656" target="_blank" rel="noreferrer">github.com/Vaishnavi11656</a>
          </div>

          <div className="info-item">
            <FaLinkedin className="contact-icon" />
            <a href="https://www.linkedin.com/in/vaishnavi-gajjala88/" target="_blank" rel="noreferrer">linkedin.com/in/vaishnavi-gajjala88</a>
          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="form-wrapper">
          <form
            onSubmit={handleSubmit}
            className="contact-form"
          >

            <input
              name="name"
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              required
            ></textarea>

            <button type="submit" disabled={status === "SENDING"}>
              {status === "SENDING" ? "Sending..." : "Send Message"}
            </button>

            {status === "SUCCESS" && (
              <p className="status-msg success">Message sent successfully!</p>
            )}
            {status === "ERROR" && (
              <p className="status-msg error">Oops! There was an error. Please try again.</p>
            )}
          </form>
        </div>

      </div>

    </div>
  );

}

export default Contact;