import React from 'react';

const Resume = () => {
  return (
    <section id="resume" style={{ padding: '80px 100px', backgroundColor: '#111111' }}>
      
      
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#edb91f', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
          MY JOURNEY
        </h3>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginTop: '5px', color: '#ffffff' }}>
          My <span style={{ color: '#edb91f' }}>Resume</span>
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: '#edb91f', marginTop: '10px' }}></div>
      </div>

      
      <div style={{ marginBottom: '40px' }}>
        <span style={{
          backgroundColor: '#edb91f',
          color: '#ffffff',
          padding: '10px 25px',
          borderRadius: '4px',
          fontWeight: 'bold',
          fontSize: '15px',
          display: 'inline-block'
        }}>
           Education
        </span>
      </div>

      
      <div style={{ 
        position: 'relative', 
        borderLeft: '3px solid #222222', 
        paddingLeft: '30px', 
        marginLeft: '15px',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px' 
      }}>
        
        <div style={{ position: 'relative' }}>
        
          <div style={{ position: 'absolute', width: '12px', height: '12px', backgroundColor: '#edb91f', borderRadius: '50%', left: '-38px', top: '6px' }}></div>
          
          <div style={{ backgroundColor: '#0d0d0d', padding: '25px', borderRadius: '6px', border: '1px solid #222222' }}>
            <span style={{ backgroundColor: '#1a1a1a', color: '#edb91f', padding: '4px 12px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>
              2025 – PRESENT
            </span>
            <h3 style={{ color: '#ffffff', marginTop: '15px', fontSize: '20px' }}>Diploma in Information Technology</h3>
            <p style={{ color: '#666666', fontSize: '14px', marginTop: '5px' }}>Institute of Technology,University Of Moratuwa</p>
            <p style={{ color: '#aaaaaa', fontSize: '14px', marginTop: '10px', lineHeight: '1.5' }}>
              Specializing in Software Engineering and Network Infrastructure. Developing practical knowledge on full-stack web architectures and networking routing models.
            </p>
          </div>
        </div>

        
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', width: '12px', height: '12px', backgroundColor: '#edb91f', borderRadius: '50%', left: '-38px', top: '6px' }}></div>
          
          <div style={{ backgroundColor: '#0d0d0d', padding: '25px', borderRadius: '6px', border: '1px solid #222222' }}>
            <span style={{ backgroundColor: '#1a1a1a', color: '#edb91f', padding: '4px 12px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>
              2020 – 2022
            </span>
            <h3 style={{ color: '#ffffff', marginTop: '15px', fontSize: '20px' }}>G.C.E. Advanced Level (A/L) Examination</h3>
            <p style={{ color: '#666666', fontSize: '14px', marginTop: '5px' }}>MR/Palatuwa Central College</p>
            <p style={{ color: '#aaaaaa', fontSize: '14px', marginTop: '10px', lineHeight: '1.5' }}>
              Successfully completed Advanced Level examination in Physical Science stream.
            </p>
          </div>
        </div>

    
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', width: '12px', height: '12px', backgroundColor: '#edb91f', borderRadius: '50%', left: '-38px', top: '6px' }}></div>
          
          <div style={{ backgroundColor: '#0d0d0d', padding: '25px', borderRadius: '6px', border: '1px solid #222222' }}>
            <span style={{ backgroundColor: '#1a1a1a', color: '#edb91f', padding: '4px 12px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>
              2018 – 2021
            </span>
            <h3 style={{ color: '#ffffff', marginTop: '15px', fontSize: '20px' }}>G.C.E. Ordinary Level (O/L) Examination</h3>
            <p style={{ color: '#666666', fontSize: '14px', marginTop: '5px' }}>MR/Thelijjawila Royal Collage</p>
            <p style={{ color: '#aaaaaa', fontSize: '14px', marginTop: '10px', lineHeight: '1.5' }}>
              Successfully completed Ordinary Level examination.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default Resume;