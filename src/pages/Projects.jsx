import React from 'react';


function ProjectBox(props) {
  return (
    <div style={{ backgroundColor: '#0d0d0d', padding: '25px', borderRadius: '6px', border: '1px solid #222222', marginBottom: '20px' }}>
      
      <h3 style={{ color: '#edb91f', marginBottom: '8px', fontSize: '20px' }}>{props.title}</h3>
      <p style={{ color: '#cccccc', fontSize: '14px', marginBottom: '15px' }}><strong>Technologies:</strong> {props.tech}</p>
      <p style={{ color: '#aaaaaa', fontSize: '14px', lineHeight: '1.5', marginBottom: '15px' }}>
        {props.desc}
      </p>
      
    </div>
  );
}


const Projects = () => {
  return (
    <section id="projects" style={{ padding: '80px 100px', backgroundColor: '#111111' }}>
      
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ color: '#edb91f', fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase', margin: 0 }}>
          MY WORK
        </h3>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '5px', color: '#ffffff' }}>
          Academic <span style={{ color: '#edb91f' }}>Projects</span>
        </h2>
        <div style={{ width: '50px', height: '3px', backgroundColor: '#edb91f', marginTop: '10px' }}></div>
      </div>

      
      <div>
        <div style={{ marginBottom: '30px' }}>
          <ProjectBox 
            title="NextStep-Career-Platform"
            tech="React, Vite, Tailwind CSS,MongoDB, Node.js, Express.js,Gemini AI"
            desc="Smart Career Guidance and Course Recommendation Platform."
          />
          <a href="https://github.com/samudinipremachandra-jpg/NextStep-Career-Platform.git" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: '12px', color: '#edb91f', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
            GitHub Repository →
          </a>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <ProjectBox 
            title="HR-management-system"
            tech="Vue, PHP, GO, Js,Docker"
            desc="Human Resource Management (HRM) System with Attendance and Leave Management modules, built using Vue.js (frontend) and Go (backend). Supports REST API integration and is designed for ERP-based enterprise system development."
          />
          <a href="https://github.com/Nisansala26/HR_Management_System.git" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: '12px', color: '#edb91f', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
            GitHub Repository →
          </a>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <ProjectBox 
            title="Zero-Waste"
            tech="PHP, MySQL, HTML, CSS, React, AI"
            desc="AI powered Smart Surplus Food Redistribution and Waste Reduction System"
          />
          <a href="https://github.com/anjanashasimal/Zero-Waste.git" target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: '12px', color: '#edb91f', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
            GitHub Repository →
          </a>
        </div>
      </div>

    </section>
  );
};

export default Projects;