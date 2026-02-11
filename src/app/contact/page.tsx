'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          data: formData,
        }),
      });
  
      const result = await response.json();
      if (response.ok) {
        alert(result.message || 'Your message was sent successfully!');
      } else {
        alert('Submission failed: ' + result.error);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong. Please try again later.');
    }
  };  

  return (
    <div>
      {/* Banner Section */}
      <section
        className="d-flex align-items-center justify-content-center text-white text-center"
        style={{
          height: '300px',
          backgroundImage: 'url(/images/contact-bg.jpg)', // Replace with your own image
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
          }}
        />
        <div style={{ zIndex: 1 }}>
          <h1 className="fw-bold">CONTACT US</h1>
          <p>
            <Link href="/" className="text-white text-decoration-none">Home</Link> → Contact Us
          </p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row gy-4">
            <div className="col-md-4">
              <h5>Phone</h5>
              <p>📞 +91 6370913602</p>
              <p>📞 +91 9556032155</p>
            </div>
            <div className="col-md-4">
              <h5>Address</h5>
              <p>📍 near TVS showroom ,Bhatli Road,Bargarh,Odisha</p>
            </div>
            <div className="col-md-4">
              <h5>Email</h5>
              <p>📧 info@Gurukul.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section style={{ backgroundColor: '#ffeaea', padding: '4rem 1rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h6 className="text-danger fw-bold">CONTACT WITH US!</h6>
          <h2 className="fw-bold">Get in Touch</h2>
          <hr style={{ width: '80px', border: '2px solid #7d2c2c' }} />

          <form onSubmit={handleSubmit} className="mt-4">
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your Name*"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email Address*"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Phone Number*"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  name="subject"
                  className="form-control"
                  placeholder="Subject*"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <textarea
                  name="message"
                  className="form-control"
                  placeholder="Write Your Message*"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-danger mt-4 px-4 py-2">
              SEND MESSAGE →
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section>
      <div className="container my-5">
  <h4 className="text-center mb-3">Find Us On Google Maps</h4>
  <div className="ratio ratio-16x9">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14830.310654617276!2d83.617!3d21.3335!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1bfb6f99d897c1%3A0xe405ee74b4ab166b!2s8JX4%2B6VQ%2C%20Bargarh%2C%20Odisha%20768028!5e0!3m2!1sen!2sin!4v1720430703928!5m2!1sen!2sin"
      width="100%"
      height="450"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</div>

      </section>
    </div>
  );
};

export default ContactPage;
