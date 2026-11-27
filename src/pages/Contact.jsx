
import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <main className="page-content">
      <p className="subtitle">GET IN TOUCH</p>

      <h1>Contact Us</h1>

      <p>Have a question? Send us a message.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Write your message..."
          rows="5"
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            setSubmitted(false);
          }}
          required
        />

        <button type="submit">Send Message</button>

        {submitted && (
          <p className="success-message">
            Thank you! Your message has been submitted successfully.
          </p>
        )}
      </form>
    </main>
  );
}

export default Contact;
