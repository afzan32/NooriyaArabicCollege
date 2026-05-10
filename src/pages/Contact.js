import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = () => {
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in all required fields.');
      return;
    }
    alert(`Thank you, ${form.name}! Your message has been received. We will respond to ${form.email} shortly.`);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <PageHeader title="Contact Us" />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px 80px' }}>
        <div className="contact-grid">
          {/* LEFT: Info */}
          <div>
            <span className="section-label">Get in Touch</span>
            <h2 className="section-title" style={{ marginBottom: 28 }}>We'd Love to Hear from You</h2>

            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <div className="contact-info-text">
                <strong>Address</strong>
                {/* TODO: Update with the college's exact verified address */}
                <p>Nooriya Arabic College<br />C837+VVM, Thoppur<br />Sri Lanka</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">📞</div>
              <div className="contact-info-text">
                <strong>Phone</strong>
                <p><a href="tel:0752609911" style={{ color: 'var(--green)', fontWeight: 700 }}>075 260 9911</a></p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">✉</div>
              <div className="contact-info-text">
                <strong>Email</strong>
                <p>info@nooriyacollege.lk</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">🕐</div>
              <div className="contact-info-text">
                <strong>Office Hours</strong>
                <p>Monday – Friday: 8:00 AM – 5:00 PM<br />Saturday: 8:00 AM – 1:00 PM</p>
              </div>
            </div>

            <div style={{ marginTop: 8 }}>
              <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--gold-dark)', marginBottom: 12 }}>Follow Us</p>
              <div className="social-links">
                {/* TODO: Replace href="#" with actual social media URLs */}
                <a href="#" className="social-link" title="Facebook" aria-label="Facebook">📘</a>
                <a href="#" className="social-link" title="Instagram" aria-label="Instagram">📸</a>
                <a href="#" className="social-link" title="WhatsApp" aria-label="WhatsApp">💬</a>
                <a href="#" className="social-link" title="YouTube" aria-label="YouTube">▶</a>
              </div>
            </div>

            {/* Google Maps */}
            <div className="map-container" style={{ marginTop: 28 }}>
              {/* TODO: Replace src URL with the exact Google Maps embed URL for Nooriya Arabic College.
                  To get embed URL: Google Maps → Search college location → Share → Embed a map → Copy iframe src */}
              <iframe
                title="Nooriya Arabic College Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.6209553992!2d80.7717536!3d7.8731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afce6c73d2c1c81%3A0x1f5c6e2e3b5e1a3!2sThoppur%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1700000000000"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div>
            <div style={{ background: 'var(--white)', borderRadius: 8, padding: '36px 32px', boxShadow: 'var(--shadow-lg)', borderTop: '4px solid var(--gold)' }}>
              <h3 style={{ marginBottom: 8 }}>Send Us a Message</h3>
              <p style={{ fontSize: 14, color: 'var(--text-light)', marginBottom: 28 }}>
                Have a question or want to know more about our programmes? Fill out the form and we'll get back to you promptly, إن شاء الله.
              </p>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input className="form-input" name="name" value={form.name} onChange={handle} placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" name="email" value={form.email} onChange={handle} placeholder="your@email.com" />
                </div>
                <div className="form-group full">
                  <label className="form-label">Subject</label>
                  <input className="form-input" name="subject" value={form.subject} onChange={handle} placeholder="What is this regarding?" />
                </div>
                <div className="form-group full">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" name="message" value={form.message} onChange={handle} placeholder="Write your message here…" style={{ minHeight: 160 }} />
                </div>
              </div>
              <button className="btn-submit" onClick={submit} style={{ width: '100%', marginTop: 16 }}>
                Send Message ✉
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
