import React, { useState } from 'react';
import { getContactMessages, saveContactMessages } from '../utils/dataStore';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    setTimeout(() => {
      const messages = getContactMessages();
      const newMessage = {
        id: Date.now(),
        timestamp: Date.now(),
        ...formData,
        read: false
      };
      saveContactMessages([...messages, newMessage]);
      
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      alert("Message sent successfully! We'll get back to you soon.");
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <main className="contact-page">
      <div className="contact-hero">
        <h1 data-animate="fade-up">Get in Touch</h1>
        <p data-animate="fade-up" data-delay="100">
          Whether you have a question about our products, pricing, or need expert advice for your project, our team is ready to answer all your questions.
        </p>
      </div>

      <section className="contact-section">
        <div className="contact-grid">
          
          <div className="contact-info" data-animate="fade-right">
            <div className="contact-info-card">
              <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                Phone
              </h3>
              <p>+91 98765 43210</p>
              <p>+91 12345 67890</p>
            </div>
            
            <div className="contact-info-card">
              <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                Email
              </h3>
              <p>info@rannadebuildmart.com</p>
              <p>support@rannadebuildmart.com</p>
            </div>
            
            <div className="contact-info-card">
              <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Headquarters
              </h3>
              <p>123 Luxury Lane, Design District</p>
              <p>Mumbai, Maharashtra 400001, India</p>
            </div>

            <div className="contact-info-card">
              <h3>
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                Business Hours
              </h3>
              <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
              <p>Saturday: 10:00 AM - 5:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          <div className="contact-form-container" data-animate="fade-left">
            <h2>Send us a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="How can we help?" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write your message here..." required></textarea>
              </div>
              <button type="submit" className="contact-submit-btn" disabled={isSubmitted}>
                {isSubmitted ? 'SENDING...' : 'SEND MESSAGE'}
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
};

export default Contact;
