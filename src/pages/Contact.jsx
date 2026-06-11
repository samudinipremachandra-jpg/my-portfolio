import React from 'react';

const Contact = () => {
  return (
    <section id="contact" style={{ padding: '80px 100px', backgroundColor: '#0d0d0d' }}>
      
      
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#edb91f', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
          GET IN TOUCH
        </h3>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginTop: '5px', color: '#ffffff' }}>
          Contact <span style={{ color: '#edb91f' }}>Me</span>
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: '#edb91f', marginTop: '10px' }}></div>
      </div>

      {/* ප්‍රධාන Row එක */}
      <div style={{ display: 'flex', gap: '50px', justifyContent: 'space-between' }}>
        
        {/* වම් පැත්ත: විස්තර කාඩ් පත් */}
        <div style={{ flex: '1', maxWidth: '40%' }}>
          <p style={{ color: '#aaaaaa', fontSize: '16px', lineHeight: '1.6', marginBottom: '30px' }}>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of something great.
          </p>

          <div style={{ backgroundColor: '#111111', padding: '20px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #222222' }}>
            <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase' }}>EMAIL</p>
            <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600', marginTop: '5px' }}>samudinipremachandra@gmail.com</p>
          </div>

          <div style={{ backgroundColor: '#111111', padding: '20px', borderRadius: '8px', marginBottom: '15px', border: '1px solid #222222' }}>
            <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase' }}>PHONE</p>
            <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600', marginTop: '5px' }}>+94 767647815</p>
          </div>

          <div style={{ backgroundColor: '#111111', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #222222' }}>
            <p style={{ fontSize: '12px', color: '#666666', fontWeight: 'bold', textTransform: 'uppercase' }}>LOCATION</p>
            <p style={{ fontSize: '15px', color: '#ffffff', fontWeight: '600', marginTop: '5px' }}>Matara, Sri Lanka</p>
          </div>
        </div>

        
        <div style={{ flex: '1' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ display: 'flex', gap: '20px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', marginBottom: '8px' }}>Your Name</label>
                <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '12px', backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '6px', color: '#ffffff' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', marginBottom: '8px' }}>Email Address</label>
                <input type="email" placeholder="john@email.com" style={{ width: '100%', padding: '12px', backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '6px', color: '#ffffff' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', marginBottom: '8px' }}>Subject</label>
              <input type="text" placeholder="Project Discussion" style={{ width: '100%', padding: '12px', backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '6px', color: '#ffffff' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', color: '#ffffff', marginBottom: '8px' }}>Message</label>
              <textarea placeholder="Tell me about your project..." rows="6" style={{ width: '100%', padding: '12px', backgroundColor: '#111111', border: '1px solid #222222', borderRadius: '6px', color: '#ffffff', resize: 'vertical' }}></textarea>
            </div>

            
            <div>
              <button 
                type="button" 
                onClick={() => alert("Succesfully completed")} 
                style={{
                  backgroundColor: '#edb91f',
                  color: '#ffffff',
                  padding: '14px 30px',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Send Message →
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;