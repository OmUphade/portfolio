import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" style={{ paddingBottom: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="bento-card span-col-4" style={{ textAlign: 'center', padding: '4rem 2rem', alignItems: 'center' }}>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>Get In Touch</h2>
          <p style={{ maxWidth: '500px', marginBottom: '3rem', color: 'var(--text-secondary)' }}>
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex-row" style={{ gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem', justifyContent: 'center' }}>
            <div className="flex-row" style={{ color: 'var(--text-secondary)' }}>
              <Mail size={18} color="var(--text-primary)" /> omuphadel@gmail.com
            </div>
            <div className="flex-row" style={{ color: 'var(--text-secondary)' }}>
              <Phone size={18} color="var(--text-primary)" /> +91 9730334101
            </div>
            <div className="flex-row" style={{ color: 'var(--text-secondary)' }}>
              <MapPin size={18} color="var(--text-primary)" /> Pune, India
            </div>
          </div>

          <a href="mailto:omuphadel@gmail.com" className="pill-button">
            Say Hello
          </a>
        </div>
        
        <footer style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          <p>Built with React Three Fiber, Framer Motion, and Vanilla CSS</p>
          <p style={{ marginTop: '0.5rem' }}>&copy; {new Date().getFullYear()} Om Uphade</p>
        </footer>
      </motion.div>
    </section>
  );
}
