import React from 'react';
import { Palette, Hammer, Info, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="navbar"
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1rem 0'
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <img src="/assets/logo.png" alt="Logo" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
          <h2 style={{ fontSize: '1.2rem', color: 'white', margin: 0 }}>FASHION PAINTS</h2>
        </div>
        
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#paints" style={navLinkStyle}><Palette size={18} /> Paints</a>
          <a href="#hardware" style={navLinkStyle}><Hammer size={18} /> Hardware</a>
          <a href="#contact" style={navLinkStyle}><Phone size={18} /> Contact</a>
        </div>
      </div>
    </motion.nav>
  );
};

const navLinkStyle = {
  textDecoration: 'none',
  color: '#94a3b8',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontWeight: '600',
  fontSize: '0.9rem',
  transition: 'color 0.3s ease'
};

export default Navbar;
