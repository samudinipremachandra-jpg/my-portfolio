import React from 'react';

const Skills = () => {
  return (
    <section id="skills" style={{ 
      padding: '100px 80px', 
      backgroundColor: '#0d0d0d', 
      minHeight: '75vh', 
      display: 'flex',
      flexDirection: 'column'
    }}>
      
      
      <div style={{ marginBottom: '5px' }}>
        <h3 style={{ color: '#edb91f', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
          MY SKILLS
        </h3>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginTop: '5px', color: '#ffffff', marginBottom: '10px' }}>
          My <span style={{ color: '#edb91f' }}>Skills</span>
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: '#edb91f', marginBottom: '40px' }}></div>
      </div>

      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>HTML / CSS</div>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>JavaScript</div>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>React.js</div>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>Java</div>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>PHP / MySQL</div>
        <div style={{ backgroundColor: '#3b3b39', color: '#ffffff', padding: '14px 28px', borderRadius: '30px', fontSize: '15px', fontWeight: '600', border: '1px solid #222222' }}>Vue</div>
      </div>

    </section>
  );
};

export default Skills;