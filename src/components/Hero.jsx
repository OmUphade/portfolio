import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" style={{ alignItems: 'flex-start', justifyContent: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '1.5rem', fontWeight: 700 }}>
          Hi, I'm <br /><span className="text-gradient">Om Uphade</span>
        </h1>
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          Full-Stack Web Developer building dynamic, scalable, and modern digital experiences.
        </p>
        
        <div className="flex-row">
          <a href="#projects" className="pill-button">
            View My Work <ArrowRight size={18} />
          </a>
          <a href="https://github.com/omuphade" target="_blank" rel="noreferrer" className="pill-button secondary">
            GitHub
          </a>
          <a href="https://linkedin.com/in/omuphade" target="_blank" rel="noreferrer" className="pill-button secondary">
            LinkedIn
          </a>
        </div>
      </motion.div>
    </section>
  );
}
