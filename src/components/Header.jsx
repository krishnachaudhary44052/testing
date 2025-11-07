import React, { useState } from 'react';
import '../Styles/Header.css'; 

const navLinks = [
  { name: 'About Us', href: '#' },
  { name: 'Packages', href: '#' },
  { name: 'Disease Treatment', href: '#' },
  { name: 'Stay', href: '#' },
  { name: 'Insurance', href: '#' },
  { name: 'Testimonials', href: '#' },
  { name: 'Contact Us', href: '#' },
  { name: 'Payment', href: '#' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-flex-content">
          <div className="navbar-logo">
            <span className="logo-main">SHATHAYU</span>
            <span className="logo-sub">AYURVEDA YOGA RETREAT</span>
          </div>
          <div className="navbar-links-desktop">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>
          <div className="mobile-menu-wrapper">
            <button
              onClick={toggleMenu}
              className="hamburger-button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">Open main menu</span>
              
              <svg className={`icon-hamburger ${isMenuOpen ? 'is-hidden' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              
              <svg className={`icon-close ${isMenuOpen ? 'is-visible' : ''}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={`navbar-links-mobile ${isMenuOpen ? 'is-open' : ''}`} id="mobile-menu">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="mobile-nav-link"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;