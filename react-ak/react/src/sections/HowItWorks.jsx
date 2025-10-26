// src/components/sections/HowItWorks.jsx
import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = ({ darkMode }) => {
  useEffect(() => {
    gsap.from('.step', {
      scrollTrigger: { trigger: '.steps', start: 'top 80%' },
      opacity: 0,
      y: 100,
      stagger: 0.2,
      duration: 0.8
    });
  }, []);

  const sectionStyle = {
    padding: '6rem 5%',
    background: darkMode ? '#0f172a' : '#ffffff'
  };

  const titleStyle = {
    textAlign: 'center',
    fontSize: '3rem',
    marginBottom: '3rem',
    color: darkMode ? '#e2e8f0' : '#1e293b',
    fontFamily: "'Playfair Display', serif"
  };

  const stepsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  };

  const stepStyle = {
    background: darkMode ? '#1e293b' : 'white',
    padding: '2rem',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.3s'
  };

  const steps = [
    { icon: '📅', title: 'Schedule', description: 'Pick a time. We arrive at your door.' },
    { icon: '👔', title: 'Clean & Tailor', description: 'Expert wash or tailoring with care.' },
    { icon: '🚚', title: 'Delivered', description: 'Fresh clothes, delivered fast.' }
  ];

  return (
    <section id="how" style={sectionStyle}>
      <h2 style={titleStyle}>How It Works</h2>
      <div className="steps" style={stepsStyle}>
        {steps.map((step, index) => (
          <div key={index} className="step" style={stepStyle}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{step.icon}</div>
            <h3 style={{ margin: '1rem 0', color: '#4f46e5' }}>{step.title}</h3>
            <p style={{ color: darkMode ? '#cbd5e1' : '#64748b' }}>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;

