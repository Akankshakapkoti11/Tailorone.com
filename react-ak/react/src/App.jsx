import React, { useState, useEffect, useRef } from 'react';
import { useLoadScript } from '@react-google-maps/api';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const libraries = ['places'];

// Header Component
const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header style={{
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
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '2.2rem',
        fontWeight: 800,
        color: '#4f46e5'
      }}>
        Tailor<span style={{ color: '#10b981' }}>One</span>
      </div>
      <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <a href="#how" style={{ color: darkMode ? '#e2e8f0' : '#1e293b', textDecoration: 'none', fontWeight: 600 }}>How It Works</a>
        <a href="#services" style={{ color: darkMode ? '#e2e8f0' : '#1e293b', textDecoration: 'none', fontWeight: 600 }}>Services</a>
        <a href="#testimonials" style={{ color: darkMode ? '#e2e8f0' : '#1e293b', textDecoration: 'none', fontWeight: 600 }}>Reviews</a>
        <a href="#booking" style={{ color: darkMode ? '#e2e8f0' : '#1e293b', textDecoration: 'none', fontWeight: 600 }}>Book Now</a>
        <a href="#tracker" style={{ color: darkMode ? '#e2e8f0' : '#1e293b', textDecoration: 'none', fontWeight: 600 }}>Track Order</a>
        <button 
          onClick={toggleDarkMode}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: darkMode ? '#e2e8f0' : '#1e293b'
          }}
        >
          🌙
        </button>
      </nav>
    </header>
  );
};

// Hero Component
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
    };
  }, []);

  return (
    <section style={{
      minHeight: '100vh',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      overflow: 'hidden'
    }}>
      <canvas ref={canvasRef} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.6), rgba(139, 92, 246, 0.6))',
        zIndex: -1
      }} />
      <div className="hero-content" style={{
        maxWidth: '800px',
        padding: '2rem',
        color: 'white'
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
        <div>
          <a href="#booking" className="btn" style={{
            display: 'inline-block',
            padding: '1rem 2.5rem',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            fontWeight: 600,
            textDecoration: 'none',
            marginRight: '1rem'
          }}>Get Started</a>
          <a href="tel:+919876543210" className="btn-outline" style={{
            display: 'inline-block',
            padding: '1rem 2.5rem',
            background: 'transparent',
            color: 'white',
            border: '2px solid white',
            borderRadius: '50px',
            fontWeight: 600,
            textDecoration: 'none'
          }}>Call Us</a>
        </div>
      </div>
    </section>
  );
};

// Tracker Component
const Tracker = ({ isLoaded }) => {
  const mapRef = useRef(null);
  const [orderId, setOrderId] = useState('');
  const [map, setMap] = useState(null);
  const [driverMarker, setDriverMarker] = useState(null);
  const [destinationMarker, setDestinationMarker] = useState(null);
  const [routePath, setRoutePath] = useState(null);
  const [trackingInterval, setTrackingInterval] = useState(null);

  useEffect(() => {
    if (isLoaded && mapRef.current && !map) {
      const newMap = new window.google.maps.Map(mapRef.current, {
        zoom: 14,
        center: { lat: 19.076, lng: 72.8777 }
      });
      setMap(newMap);
    }
  }, [isLoaded, map]);

  const generateRoute = (start, end, points) => {
    const route = [];
    for (let i = 0; i <= points; i++) {
      const ratio = i / points;
      const randomOffset = (Math.random() - 0.5) * 0.002;
      route.push({
        lat: start.lat + (end.lat - start.lat) * ratio + randomOffset,
        lng: start.lng + (end.lng - start.lng) * ratio + randomOffset
      });
    }
    return route;
  };

  const animateMarker = (marker, newPosition) => {
    const startPosition = marker.getPosition();
    const startLat = startPosition.lat();
    const startLng = startPosition.lng();
    const endLat = newPosition.lat;
    const endLng = newPosition.lng;
    
    let step = 0;
    const steps = 10;
    
    const interval = setInterval(() => {
      step++;
      const ratio = step / steps;
      const currentLat = startLat + (endLat - startLat) * ratio;
      const currentLng = startLng + (endLng - startLng) * ratio;
      
      marker.setPosition({ lat: currentLat, lng: currentLng });
      
      if (step >= steps) {
        clearInterval(interval);
      }
    }, 100);
  };

  const loadTracking = () => {
    if (!orderId) {
      alert('Please enter a valid Order ID');
      return;
    }

    // Clear previous tracking
    if (trackingInterval) clearInterval(trackingInterval);
    if (driverMarker) driverMarker.setMap(null);
    if (destinationMarker) destinationMarker.setMap(null);
    if (routePath) routePath.setMap(null);

    const destination = { lat: 19.076, lng: 72.8777 };
    const driverStart = {
      lat: 19.076 + (Math.random() * 0.02 - 0.01),
      lng: 72.8777 + (Math.random() * 0.02 - 0.01)
    };

    const route = generateRoute(driverStart, destination, 20);
    let currentRouteIndex = 0;

    // Add destination marker
    const destMarker = new window.google.maps.Marker({
      position: destination,
      map: map,
      title: 'Your Location',
      icon: {
        url: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
        scaledSize: new window.google.maps.Size(40, 40)
      },
      animation: window.google.maps.Animation.DROP
    });
    setDestinationMarker(destMarker);

    // Add driver marker
    const dMarker = new window.google.maps.Marker({
      position: route[0],
      map: map,
      title: 'Delivery Driver',
      icon: {
        url: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
        scaledSize: new window.google.maps.Size(50, 50)
      },
      animation: window.google.maps.Animation.BOUNCE
    });
    setDriverMarker(dMarker);

    setTimeout(() => dMarker.setAnimation(null), 2000);

    // Draw route
    const path = new window.google.maps.Polyline({
      path: route,
      geodesic: true,
      strokeColor: '#4f46e5',
      strokeOpacity: 0.8,
      strokeWeight: 4,
      map: map
    });
    setRoutePath(path);

    // Fit bounds
    const bounds = new window.google.maps.LatLngBounds();
    bounds.extend(driverStart);
    bounds.extend(destination);
    map.fitBounds(bounds);

    // Info window
    const infoWindow = new window.google.maps.InfoWindow({
      content: `
        <div style="padding: 10px; font-family: Inter, sans-serif;">
          <h3 style="margin: 0 0 5px 0; color: #4f46e5;">Your Driver</h3>
          <p style="margin: 0;">ETA: ${Math.floor(route.length / 4)} minutes</p>
          <p style="margin: 5px 0 0 0; font-size: 0.9em; color: #64748b;">Order ID: ${orderId}</p>
        </div>
      `
    });

    dMarker.addListener('click', () => infoWindow.open(map, dMarker));

    // Animate driver
    const interval = setInterval(() => {
      if (currentRouteIndex < route.length - 1) {
        currentRouteIndex++;
        const newPosition = route[currentRouteIndex];
        animateMarker(dMarker, newPosition);
        path.setPath(route.slice(0, currentRouteIndex + 1));
        map.panTo(newPosition);
      } else {
        clearInterval(interval);
        dMarker.setAnimation(window.google.maps.Animation.BOUNCE);
        alert('Your order has arrived! 🎉');
      }
    }, 1000);

    setTrackingInterval(interval);
  };

  return (
    <section id="tracker" style={{ padding: '6rem 5%', background: '#f8fafc' }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3rem',
        marginBottom: '3rem',
        fontFamily: "'Playfair Display', serif"
      }}>Track Your Order</h2>
      <div style={{
        maxWidth: '500px',
        margin: '0 auto 2rem',
        display: 'flex',
        gap: '1rem'
      }}>
        <input
          type="text"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Enter Order ID"
          style={{
            flex: 1,
            padding: '0.8rem',
            border: '1px solid #64748b',
            borderRadius: '8px',
            fontSize: '1rem'
          }}
        />
        <button
          onClick={loadTracking}
          className="btn"
          style={{
            padding: '0.8rem 2rem',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          Track
        </button>
      </div>
      <div
        ref={mapRef}
        style={{
          height: '400px',
          width: '100%',
          borderRadius: '16px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
        }}
      />
    </section>
  );
};

// Main App Component
function App() {
  const [darkMode, setDarkMode] = useState(false);
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: 'AIzaSyAOVYRIgupAurZup5y1PRh8Ismb1A3lLao',
    libraries
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f172a' : '#f8fafc';
    document.body.style.color = darkMode ? '#e2e8f0' : '#1e293b';
  }, [darkMode]);

  return (
    <div className="App">
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      
      {/* WhatsApp Float */}
      <a
        href="https://wa.me/919876543210"
        style={{
          position: 'fixed',
          bottom: '80px',
          right: '20px',
          background: '#25d366',
          color: 'white',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem',
          zIndex: 1000,
          textDecoration: 'none'
        }}
      >
        💬
      </a>

      <Hero />
      
      <Tracker isLoaded={isLoaded} />
      
      {/* Add other sections here: BookingWizard, HowItWorks, Services, Testimonials, CTA, Footer */}
      
      <footer style={{
        background: '#1e293b',
        color: 'white',
        textAlign: 'center',
        padding: '3rem 5%'
      }}>
        <p>
          &copy; 2025 TailorOne. All rights reserved. |{' '}
          <a href="tel:+919876543210" style={{ color: '#10b981' }}>+91 98765 43210</a> |{' '}
          <a href="mailto:hello@tailorone.co.in" style={{ color: '#10b981' }}>hello@tailorone.co.in</a>
        </p>
      </footer>
    </div>
  );
}

export default App;