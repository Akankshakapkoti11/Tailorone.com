// src/components/layout/Header.jsx
import React from 'react';

const Header = ({ darkMode, toggleDarkMode }) => {
  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    background: darkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(12px)',
    zIndex: 1000,
    padding: '1rem 5%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    transition: 'background 0.3s'
  };

  const logoStyle = {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2.2rem',
    fontWeight: 800,
    color: '#4f46e5'
  };

  const navStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem'
  };

  const linkStyle = {
    color: darkMode ? '#e2e8f0' : '#1e293b',
    textDecoration: 'none',
    fontWeight: 600,
    transition: 'color 0.3s'
  };

  const buttonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: darkMode ? '#e2e8f0' : '#1e293b'
  };

  return (
    <header style={headerStyle}>
      <div style={logoStyle}>
        Tailor<span style={{ color: '#10b981' }}>One</span>
      </div>
      <nav style={navStyle}>
        <a href="#how" style={linkStyle}>How It Works</a>
        <a href="#services" style={linkStyle}>Services</a>
        <a href="#testimonials" style={linkStyle}>Reviews</a>
        <a href="#booking" style={linkStyle}>Book Now</a>
        <a href="#tracker" style={linkStyle}>Track Order</a>
        <button 
          onClick={toggleDarkMode}
          style={buttonStyle}
          aria-label="Toggle dark mode"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
};

export default Header;