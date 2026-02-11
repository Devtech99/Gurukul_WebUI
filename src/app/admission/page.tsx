'use client';

import React, { useState } from 'react';

const AdmissionForm = () => {
  const [formData, setFormData] = useState({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent form reload
    console.log('Form Data Submitted:', formData);
  
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'admission',
          data: formData,
        }),
      });
  
      const result = await response.json();
      if (response.ok) {
        alert(result.message || 'Admission form submitted successfully!');
      } else {
        alert('Submission failed: ' + result.error);
      }
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong. Please try again later.');
    }
  };
  

  return (
    <>
      {/* Hero Banner */}
      <section
        className="text-white text-center d-flex align-items-center justify-content-center"
        style={{
          backgroundColor: 'grey',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '250px',
        }}
      >
        <div>
          <h1 className="fw-bold">ADMISSION</h1>
          <p>Home → Admission</p>
        </div>
      </section>

      
      <section
        style={{
          backgroundColor: '#ffe6ea',
          minHeight: '100vh',
          paddingTop: '40px',
          paddingBottom: '40px',
        }}
      >
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Registration for Academic Session 2025-26</h2>

          <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-sm">
            {/* Class Selection */}
            <div className="mb-4">
              <label className="form-label">Class</label>
              <select className="form-select" name="class" onChange={handleChange} required> //update the state on every keystrok
                <option value="">Select Class</option>
                <option value="Nursery">Nursery</option>
                <option value="LKG">LKG</option>
                <option value="UKG">UKG</option>
                <option value="1">Class 1</option>
                <option value="2">Class 2</option>
                <option value="1">Class 3</option>
                <option value="2">Class 4</option>
                <option value="1">Class 5</option>
                <option value="2">Class 6</option>
                <option value="1">Class 7</option>
                <option value="2">Class 8</option>
                <option value="1">Class 9</option>
                <option value="2">Class 10</option>
                <option value="1">Class 11</option>
                <option value="2">Class 12</option>
              </select>
            </div>

            {/* Basic Info */}
            <h5 className="fw-bold mb-3">Basic Information</h5>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <input className="form-control" placeholder="First Name *" name="firstName" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Middle Name" name="middleName" onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Last Name *" name="lastName" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <select className="form-select" name="gender" required onChange={handleChange}>
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="col-md-4">
                <input type="date" className="form-control" placeholder="Date of Birth *" name="dob" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Aadhaar No" name="aadhaar" onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Primary Contact No *" name="contact" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Email ID *" name="email" required type="email" onChange={handleChange} />
              </div>
            </div>

            {/* Father Details */}
            <h5 className="fw-bold mb-3">Father’s Details</h5>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <input className="form-control" placeholder="Father's Name *" name="fatherName" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Father's Occupation" name="fatherOccupation" onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Father's Contact No. *" name="fatherContact" required onChange={handleChange} />
              </div>
            </div>

            {/* Mother Details */}
            <h5 className="fw-bold mb-3">Mother’s Details</h5>
            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <input className="form-control" placeholder="Mother's Name *" name="motherName" required onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Mother's Occupation" name="motherOccupation" onChange={handleChange} />
              </div>
              <div className="col-md-4">
                <input className="form-control" placeholder="Mother's Contact No. *" name="motherContact" required onChange={handleChange} />
              </div>
            </div>

            {/* Address */}
            <h5 className="fw-bold mb-3">Address</h5>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <input className="form-control" placeholder="Present Address" name="address" onChange={handleChange} />
              </div>
              <div className="col-md-2">
                <input className="form-control" placeholder="Country" name="country" onChange={handleChange} />
              </div>
              <div className="col-md-2">
                <input className="form-control" placeholder="State" name="state" onChange={handleChange} />
              </div>
              <div className="col-md-2">
                <input className="form-control" placeholder="District" name="district" onChange={handleChange} />
              </div>
            </div>

            {/* Submit */}
            <div className="text-center">
              <button type="submit" className="btn btn-danger px-4">Submit Registration</button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default AdmissionForm;
