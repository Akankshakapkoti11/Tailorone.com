// src/components/ui/Button.jsx
import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  href, 
  type = 'button',
  className = '',
  ...props 
}) => {
  const baseStyles = {
    display: 'inline-block',
    padding: '1rem 2.5rem',
    borderRadius: '50px',
    fontWeight: 600,
    textDecoration: 'none',
    transition: 'all 0.3s',
    cursor: 'pointer',
    border: 'none',
    fontSize: '1rem'
  };

  const variants = {
    primary: {
      background: '#10b981',
      color: 'white',
      boxShadow: '0 6px 20px rgba(16, 185, 129, 0.4)',
    },
    outline: {
      background: 'transparent',
      border: '2px solid white',
      color: 'white',
    },
    secondary: {
      background: '#4f46e5',
      color: 'white',
      boxShadow: '0 6px 20px rgba(79, 70, 229, 0.4)',
    }
  };

  const styles = {
    ...baseStyles,
    ...variants[variant]
  };

  const handleHover = (e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
  };

  const handleLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
  };

  if (href) {
    return (
      <a 
        href={href}
        style={styles}
        className={className}
        onMouseEnter={handleHover}
        onMouseLeave={handleLeave}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      style={styles}
      className={className}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;