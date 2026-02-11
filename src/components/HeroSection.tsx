'use client';

import { Red_Rose } from 'next/font/google';
import React from 'react';

const HeroSection = () => {
  const backgroundImageUrl = '/image/home_Banner.png'; 

  return (
    <section
      id="hero"
      className=" text-center py-5"
      style={{
        backgroundImage: `url("${backgroundImageUrl}")`, //use tamplate literal
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'darkorange'
      }}
    >
      <div className="container">
        <h1 className="display-5 fw-bold mb-3"style={{
    boxShadow: '2px 2px 10px 2px #5c54548c',
    background: '#48a05c47',
    width: '50%',
    textAlign: 'center',
    padding: '10px',
    marginLeft: '30%',
  }}>Gurukul Vidyapith</h1>
        <p className="lead mb-4" style={{fontWeight: '600',color: 'white'}}>
          Embracing the ancient Indian Gurukul tradition with a modern edge — where students live, learn, and grow in a holistic environment guided by values, discipline, and advanced technology.
        </p>
        <a href="/Admission" className="btn btn-danger btn-lg">Join Our Legacy</a>
      </div>
    </section>
  );
};

export default HeroSection;
