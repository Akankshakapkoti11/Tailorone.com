// src/components/sections/Services.jsx
import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServiceCard = ({ service, darkMode }) => {
  const [flipped, setFlipped] = useState(false);

  const cardStyle = {
    perspective: '1000px',
    height: '220px',
    cursor: 'pointer'
  };

  const innerStyle = {
    position: 'relative',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    transition: 'transform 0.6s',
    transformStyle: 'preserve-3d',
    transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)',
    background: darkMode ? '#1e293b' : 'white',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
  };

  const faceStyle = {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backfaceVisibility: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '1.5rem',
    borderRadius: '16px'
  };

  const backStyle = {
    ...faceStyle,
    transform: 'rotateY(180deg)',
    background: '#4f46e5',
    color: 'white'
  };

  return (
    <div 
      className="service"
      style={cardStyle}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div style={innerStyle}>
        <div style={faceStyle}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{service.icon}</div>
          <h3 style={{ color: '#4f46e5' }}>{service.title}</h3>
        </div>
        <div style={backStyle}>
          <p style={{ fontSize: '0.9rem' }}>{service.description}</p>
        </div>
      </div>
    </div>
  );
};

const Services = ({ darkMode }) => {
  useEffect(() => {
    gsap.from('.service', {
      scrollTrigger: { trigger: '.service-grid', start: 'top 80%' },
      opacity: 0,
      scale: 0.8,
      stagger: 0.1,
      duration: 0.6
    });
  }, []);

  const sectionStyle = {
    padding: '6rem 5%',
    background: darkMode ? '#0f172a' : '#f8fafc'
  };

  const titleStyle = {
    textAlign: 'center',
    fontSize: '3rem',
    marginBottom: '3rem',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    fontFamily: "'Playfair Display', serif"
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '2rem'
  };

  const services = [
    { icon: '🧼', title: 'Wash & Fold', description: 'Laundry done right, folded perfectly.' },
    { icon: '❄️', title: 'Dry Cleaning', description: 'Delicate care for your finest wear.' },
    { icon: '🌿', title: 'Eco Wash', description: 'Sustainable cleaning, planet-friendly.' },
    { icon: '✂️', title: 'Alterations', description: 'Perfect fits with expert adjustments.' },
    { icon: '📏', title: 'Custom Tailoring', description: 'Bespoke fits crafted just for you.' },
    { icon: '🚚', title: 'Pickup & Delivery', description: 'Doorstep service, hassle-free.' }
  ];

  return (
    <section id="services" style={sectionStyle}>
      <h2 style={titleStyle}>Our Services</h2>
      <div className="service-grid" style={gridStyle}>
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} darkMode={darkMode} />
        ))}
      </div>
    </section>
  );
};

export default Services