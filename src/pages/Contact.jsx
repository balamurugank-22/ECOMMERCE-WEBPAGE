function Contact() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Get in Touch</h1>
        <p>
          Have a question or feedback? We'd love to hear from you.
          Reach out through any of the channels below.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div>
              <h4>Email</h4>
              <p>support@baleestore.com</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📞</div>
            <div>
              <h4>Phone</h4>
              <p>+91 9600236671</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div>
              <h4>Location</h4>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">🕐</div>
            <div>
              <h4>Working Hours</h4>
              <p>Mon – Sat, 9 AM – 6 PM</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <input className="form-input" type="text" placeholder="Your Name" />
          <input className="form-input" type="email" placeholder="Your Email" />
          <textarea className="form-textarea" placeholder="Your Message"></textarea>
          <button type="submit" className="form-submit">Send Message →</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;