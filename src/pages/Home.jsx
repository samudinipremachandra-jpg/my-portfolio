import React from 'react';
import { Link } from 'react-router-dom'; 

import myProfilePhoto from '../assets/profile.png'; 

const Home = () => {
  return (
    <section style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '80px 100px',
      minHeight: '80vh',
      backgroundColor: '#0d0d0d' 
    }}>
      
      
      <div style={{ maxWidth: '50%' }}>
        <h1 style={{ fontSize: '50px', fontWeight: 'bold', color: '#ffffff', lineHeight: '1.2' }}>
          Hi,<br />
          I'm <span style={{ color: '#edb91f' }}>Samudini<br />Premachandra</span> <br /> 
          Front-end Developer/UI,UX developer
        </h1>
        
        <p style={{ color: '#aaaaaa', marginTop: '20px', fontSize: '16px', lineHeight: '1.5' }}>
          Hi, I'm Samudini Premachandra, a Front-End Developer and IT student who loves turning ideas into clean, interactive, and user-friendly web experiences. I am passionate about web development, UI/UX design, and building applications that make people's lives easier.
        </p>
        
        
        <Link to="/contact" style={{ textDecoration: 'none' }}>
          <button style={{
            backgroundColor: '#edb91f',
            color: '#ffffff',
            padding: '12px 30px',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            marginTop: '30px',
            cursor: 'pointer'
          }}>
            Contact
          </button>
        </Link>
      </div>

      
      <div>
        <div style={{
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          overflow: 'hidden'
          
          
        }}>
          <img 
            src={myProfilePhoto} 
            alt="My Profile Picture" 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover' 
            }}
          />
        </div>
      </div>

    </section>
  );
};

export default Home;