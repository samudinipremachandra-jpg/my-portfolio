import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 80px',
      backgroundColor: '#b48b04',
      borderBottom: '1px solid #222222',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffffff', textTransform: 'lowercase' }}>
        samudini premachandra
      </div>

     
      <div style={{ display: 'flex', gap: '40px' }}>
        <Link to="/" style={{  color: '#ffffff', fontWeight: 'bold' }}>Home</Link>
        <Link to="/about" style={{color: '#ffffff', fontWeight: 'bold' }}>About</Link>
        <Link to="/resume" style={{color: '#ffffff', fontWeight: 'bold' }}>Resume</Link>
        <Link to="/skills" style={{ color: '#ffffff', fontWeight: 'bold' }}>Skills</Link>
        <Link to="/projects" style={{ color: '#ffffff', fontWeight: 'bold' }}>Projects</Link>
        <Link to="/contact" style={{ color: '#ffffff', fontWeight: 'bold' }}>Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;