import React from 'react';

const Footer = ({ darkMode }) => {
  const footerStyle = {
    background: darkMode ? '#0f172a' : '#1e293b',
    color: 'white',
    textAlign: 'center',
    padding: '3rem 5%',
    marginTop: '4rem'
  };

  const linkStyle = {
    color: darkMode ? '#fbbf24' : '#10b981',
    textDecoration: 'none',
    margin: '0 0.5rem'
  };

  return (
    <footer style={footerStyle}>
      <p>
        &copy; 2025 TailorOne. All rights reserved.
        <a href="tel:+919876543210" style={linkStyle}>
          +91 98765 43210
        </a>
        |
        <a href="mailto:hello@tailorone.co.in" style={linkStyle}>
          hello@tailorone.co.in
        </a>
      </p>
      <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <a href="#privacy" style={linkStyle}>Privacy Policy</a>
        <a href="#terms" style={linkStyle}>Terms of Service</a>
        <a href="#about" style={linkStyle}>About Us</a>
      </div>
    </footer>
  );
};

export default Footer;