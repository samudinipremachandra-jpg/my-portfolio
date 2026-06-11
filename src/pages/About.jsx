import React from 'react';
import myProfilePhoto from '../assets/profile.png';

const About = () => {
  return (
    <section id="about" style={{ padding: '80px 100px', backgroundColor: '#0d0d0d' }}>
      
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#edb91f', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
          WHO AM I
        </h3>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginTop: '5px', color: '#ffffff' }}>
          About <span style={{ color: '#edb91f' }}>Me</span>
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: '#edb91f', marginTop: '10px' }}></div>
      </div>

    
      <div style={{ display: 'flex', gap: '50px', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        
    
        <div style={{ flex: '0 0 300px' }}>
          <div style={{
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #f6f6f6',
          }}>
            <img 
              src={myProfilePhoto} 
              alt="Profile" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div style={{ flex: 1 }}>
          <p style={{ color: '#ffffff', fontSize: '16px', lineHeight: '1.6', marginBottom: '15px' }}>
            I am an undergraduate Information Technology student with a strong interest in web development, user interface design, and networking. I enjoy developing modern web applications using technologies such as HTML, CSS, JavaScript, React, and Vue.js. Through academic projects and self-learning, I have gained experience in creating responsive websites, managing databases, and solving real-world problems through technology. I am always eager to learn new skills and contribute to innovative projects.
          </p>
          <p style={{ color: '#aaaaaa', fontSize: '15px', lineHeight: '1.6', marginBottom: '30px' }}>
           Interests: Front-End Development • UI/UX Design • Database Management • Software Engineering
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', borderTop: '1px solid #222222', paddingTop: '20px' }}>
            <div style={{ minWidth: '200px' }}>
              <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '5px' }}>Name</p>
              <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600' }}>S.A.S.Samudini Premachandra</p>
            </div>
            <div style={{ minWidth: '200px' }}>
              <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '5px' }}>Email</p>
              <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600' }}>samudinipremachandra@gmail.com</p>
            </div>
            <div style={{ minWidth: '200px' }}>
              <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '5px' }}>Location</p>
              <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600' }}>Matara, Sri Lanka</p>
            </div>
            <div style={{ minWidth: '200px' }}>
              <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '5px' }}>Available</p>
              <p style={{ fontSize: '15px', color: '#2ecc71', fontWeight: '600' }}>Open to Work</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;