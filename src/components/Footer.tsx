'use client';

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-2">
          &copy; {new Date().getFullYear()} <strong>Gurukul Vidyapith</strong>. All rights reserved.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link href="/privacy" className="text-white text-decoration-none">Privacy Policy</Link>
          <Link href="/terms" className="text-white text-decoration-none">Terms of Use</Link>
          <a href="mailto:info@gurukul.edu.in" className="text-white text-decoration-none">Contact Us</a>
        </div>
        <div className="mt-3">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="me-3 text-white">
            <i className="bi bi-facebook" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="me-3 text-white">
            <i className="bi bi-linkedin" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white">
            <i className="bi bi-youtube" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
