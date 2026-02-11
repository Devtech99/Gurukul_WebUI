'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const CareerPage: React.FC = () => {
  const [formData, setFormData] = useState({
    job: '',
    name: '',
    email: '',
    phone: '',
    cv: null as File | null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData({ ...formData, cv: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      // If you plan to upload CV in future, upload it here
  
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'career',
          data: {
            job: formData.job,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            cvFileName: formData.cv?.name || 'Not uploaded',
          },
        }),
      });
  
      const result = await response.json();
      if (response.ok) {
        alert(result.message || 'Application submitted successfully!');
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
      {/* Hero Section */}
      <section
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          height: '300px',
          backgroundImage: 'url(/images/career-bg.jpg)', // Replace with your banner image path
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="fw-bold">CAREER</h1>
          <p>
            <Link href="/" className="text-white text-decoration-none">Home</Link> → Career
          </p>
        </div>
      </section>

      {/* Introduction Text */}
      <section className="py-5 bg-white text-center">
        <div className="container">
          <h2 className="fw-bold">Career@Gurukul</h2>
          <p className="mt-3">
            At Gurukul Vidyapith, located in the serene surroundings of Bargarh,
            we are committed to nurturing young minds through a blend of academic excellence,
            character development, and community engagement.
          </p>
          <p>
            We are seeking dedicated professionals who are passionate about education and
            eager to contribute to a dynamic learning environment. Be an experienced educator
            or a recent graduate, Gurukul offers a platform to grow and make a meaningful
            impact on everyone.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-5">
            {/* Why Choose & Application Process */}
            <div className="col-md-6">
              <h3 className="fw-bold">Why Choose Gurukul?</h3>
              <ul className="mt-3">
                <li>A collaborative and inclusive work culture that values diversity.</li>
                <li>Opportunities for professional development and career advancement.</li>
                <li>A commitment to holistic education that goes beyond the classroom.</li>
              </ul>

              <h4 className="fw-bold mt-5">Application Process</h4>
              <p className="mt-3">
                Interested candidates are encouraged to apply through our online application form.
                Please ensure all information is accurate, as edits are not possible after submission.
                Shortlisted candidates will be contacted via email for the next steps in the selection process.
              </p>
            </div>

            {/* Form Section */}
            <div className="col-md-6">
              <form
                onSubmit={handleSubmit}
                className="p-4 rounded"
                style={{
                  background: 'linear-gradient(to bottom, #fcdede, #dc7b7b)',
                }}
              >
                <div className="mb-3">
                  <label className="form-label fw-semibold">Job Applied For THE Post</label>
                  <select
                    className="form-control"
                    name="job"
                    value={formData.job}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Post --</option>
                    <option value="PRT Maths">PRT Maths</option>
                    <option value="TGT Science">TGT Science</option>
                    <option value="PGT English">PGT English</option>
                    <option value="Art Teacher">Art Teacher</option>
                    <option value="Computer Instructor">Computer Instructor</option>
                    <option value="Hostel Warden">Hostel Warden</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Mobile Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    placeholder="Your Mobile Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Your CV</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="form-control"
                    onChange={handleFileChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-dark w-100">
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerPage;
