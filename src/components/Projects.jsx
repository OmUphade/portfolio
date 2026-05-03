import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Wander Lust',
    description: 'A travel accommodation platform inspired by Airbnb, applying MVC architecture. Implemented secure authentication with Passport, server-side validation with Joi, Mapbox integration, and Cloudinary for images.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mapbox', 'Bootstrap'],
    github: '#',
    live: '#'
  },
  {
    title: 'Jarvis AI',
    description: 'A Gemini-style conversational AI web application supporting multi-turn dialogue. Features a full-stack MERN system integrating the Google Gemini API, with persistent conversation storage via MongoDB Atlas.',
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB Atlas', 'Gemini API'],
    github: '#',
    live: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="bento-container">
          {projects.map((project, idx) => (
            <div key={idx} className="bento-card span-col-2">
              <h3 style={{ fontSize: '1.8rem' }}>{project.title}</h3>
              <p style={{ marginTop: '1rem', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>
              
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>
              
              <div className="flex-row">
                <a href={project.github} className="pill-button secondary small">
                  <Code size={14} /> Code
                </a>
                <a href={project.live} className="pill-button small">
                  <ExternalLink size={14} /> Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
