import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#111111', 
      padding: '30px 80px',
      borderTop: '1px solid #222222',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto' 
    }}>
      
      <p style={{ color: '#888888', fontSize: '14px', margin: 0 }}>
        © 2026 Samudini Premachandra. All Rights Reserved.
      </p>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <a href="https://github.com" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" style={{ width: '22px', height: '22px', filter: 'invert(1)', opacity: 0.7 }} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" style={{ width: '22px', height: '22px', filter: 'invert(1)', opacity: 0.7 }} />
        </a>
        <a href="mailto:yourname@email.com" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="https://cdn-icons-png.flaticon.com/512/542/542689.png" alt="Email" style={{ width: '22px', height: '22px', filter: 'invert(1)', opacity: 0.7 }} />
        </a>
      </div>

    </footer>
  );
};

export default Footer;