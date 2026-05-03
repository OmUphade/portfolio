import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">About & Skills</h2>
        
        <div className="bento-container">
          {/* Main About Card */}
          <div className="bento-card span-col-2 span-row-2">
            <h3>Background</h3>
            <p style={{ marginTop: '1rem' }}>
              I am a Bachelor of Engineering student in Information Technology at D.Y. Patil College of Engineering, Akurdi (Graduating in 2027). 
              <br /><br />
              As a full-stack web developer, I have hands-on experience building and deploying real-world applications. 
              My work spans across conversational AI, cloud storage, secure authentication, and interactive mapping.
            </p>
          </div>

          {/* Core Skills */}
          <div className="bento-card span-col-2">
            <h3>Frameworks & Libraries</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              <span className="tech-tag">React.js</span>
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">Express.js</span>
              <span className="tech-tag">Tailwind</span>
              <span className="tech-tag">Bootstrap</span>
              <span className="tech-tag">Three.js</span>
            </div>
          </div>

          {/* Languages & DB */}
          <div className="bento-card">
            <h3>Languages</h3>
            <p style={{ marginTop: '0.5rem' }}>JavaScript, Java, HTML, CSS</p>
            <h3 style={{ marginTop: '1.5rem' }}>Databases</h3>
            <p style={{ marginTop: '0.5rem' }}>MongoDB, MySQL</p>
          </div>

          {/* Experience */}
          <div className="bento-card">
            <h3>Experience</h3>
            <p style={{ marginTop: '0.5rem', color: 'var(--text-primary)', fontWeight: 500 }}>Research Intern</p>
            <p style={{ fontSize: '0.85rem' }}>DYPCOE | Jan 2026</p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>Organized & structured 5.5GB of EEG data for Brain-Computer Interface research.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
