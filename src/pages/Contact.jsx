import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("Sending...");

    try {
      const response = await fetch(
        "https://portfolio-backend-bmk8.onrender.com/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();

      console.log("Saved contact:", data);

      setStatus("Message sent successfully! ✓");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="contact-page">

      <div className="contact-header">
        <span className="section-number">07</span>

        <h2>Let's Connect</h2>

        <p>
          Have a project, opportunity, or just want to say hello?
          Feel free to send me a message.
        </p>
      </div>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >

        <div className="contact-input-group">
          <label>Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-input-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-input-group">
          <label>Message</label>

          <textarea
            name="message"
            placeholder="Write your message..."
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button
          type="submit"
          className="contact-submit"
        >
          Send Message →
        </button>

        {status && (
          <p className="contact-status">
            {status}
          </p>
        )}

      </form>

    </div>
  );
}

export default Contact;