// src/components/sections/Hero.jsx
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import Button from '../ui/Button';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.position.z = 5;

    const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const material = new THREE.MeshBasicMaterial({ color: 0x10b981, wireframe: true });
    const torusKnot = new THREE.Mesh(geometry, material);
    scene.add(torusKnot);

    const animate = () => {
      requestAnimationFrame(animate);
      torusKnot.rotation.x += 0.01;
      torusKnot.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    gsap.from('.hero-content', { opacity: 0, y: 50, duration: 1, delay: 0.5 });

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  const heroStyle = {
    minHeight: '100vh',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    overflow: 'hidden'
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.6), rgba(139, 92, 246, 0.6))',
    zIndex: -1
  };

  return (
    <section style={heroStyle}>
      <canvas ref={canvasRef} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -2
      }} />
      <div style={overlayStyle} />
      <div className="hero-content" style={{
        maxWidth: '800px',
        padding: '2rem',
        color: 'white',
        zIndex: 1
      }}>
        <h1 style={{
          fontSize: '4.5rem',
          fontFamily: "'Playfair Display', serif",
          marginBottom: '1.5rem',
          lineHeight: 1.2
        }}>
          Revive Your <span style={{ color: '#10b981' }}>Wardrobe</span>
        </h1>
        <p style={{ fontSize: '1.4rem', marginBottom: '2rem', opacity: 0.9 }}>
          Premium laundry & tailoring with real-time tracking. 20% OFF first order!
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button href="#booking">Get Started</Button>
          <Button href="tel:+919876543210" variant="outline">Call Us</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;


