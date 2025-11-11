import { useState } from 'react';
import '../styles/pages/contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with the Gilgit Baltistan Tourism Department</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Tourism Information Centers</h2>
          
          <div className="info-card">
            <h3>📞 Emergency Contacts</h3>
            <p>Tourist Police: 1122</p>
            <p>Rescue Services: 1122</p>
            <p>Hospital Emergency: 115</p>
          </div>

          <div className="info-card">
            <h3>🏢 Main Tourism Office</h3>
            <p>📍 Gilgit-Baltistan Tourism Department, Gilgit City</p>
            <p>📞 +92 5811 920 123</p>
            <p>✉️ info@gb-tourism.gov.pk</p>
            <p>🕘 Mon-Sat: 9:00 AM - 5:00 PM</p>
          </div>

          <div className="info-card">
            <h3>📍 Regional Offices</h3>
            <div className="regional-offices">
              <div>
                <strong>Skardu Office:</strong>
                <p>+92 5815 450 789</p>
              </div>
              <div>
                <strong>Hunza Office:</strong>
                <p>+92 5811 780 456</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send us a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;