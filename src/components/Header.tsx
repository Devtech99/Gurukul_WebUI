'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
//import logo from '@public/image/Logo 3.png'; // Uncomment and use if you have a logo

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header>
      <nav className="navbar navbar-light bg-white border-bottom fixed-top shadow-sm">
        <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
  <Image src="/image/Logo 3.png" alt="Gurukul Logo" width={40} height={40} />
  <span className="fw-bold fs-5">Gurukul</span>
</Link>

          {/* Toggle Button (mobile only) */}
          <button className="navbar-toggler d-lg-none" type="button" onClick={toggleMenu}>
            <span className="navbar-toggler-icon" />
          </button>

          {/* Desktop Nav (large screens only) */}
          <ul className="navbar-nav d-none d-lg-flex ms-auto flex-row gap-3">
            <li className="nav-item"><Link className="nav-link" href="/#hero">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/#about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/#why">Why Choose Us</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/admission">Admission</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/career">Career</Link></li>
            <li className="nav-item"><Link className="nav-link" href="/contact">Contact</Link></li>   
          </ul>
        </div>
      </nav>

      {/* Slide-in Mobile Menu (only on small screens) */}
      <div className={`custom-menu d-lg-none ${isOpen ? 'open' : ''}`}>
        <div className="menu-header d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
          <strong>Menu</strong>
          <button onClick={closeMenu} className="btn btn-sm btn-outline-secondary">✖</button>
        </div>
        <ul className="list-unstyled p-3">
          <li className="mb-2"><Link href="#hero" onClick={closeMenu}>Home</Link></li>
          <li className="mb-2"><Link href="#about" onClick={closeMenu}>About</Link></li>
          <li className="mb-2"><Link href="#why" onClick={closeMenu}>Why Choose Us</Link></li>
          <li className="mb-2"><Link href="/admission" onClick={closeMenu}>Admission</Link></li>
          <li className="mb-2"><Link href="/career" onClick={closeMenu}>Career</Link></li>
          <li className="mb-2"><Link href="/contact" onClick={closeMenu}>Contact</Link></li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
