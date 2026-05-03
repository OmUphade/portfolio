import React from 'react';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      {/* 3D Background */}
      <div className="canvas-container">
        <Background3D />
      </div>

      {/* Main Content */}
      <main className="content-wrapper">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
