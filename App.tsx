
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import AIPersona from './components/AIPersona';
import Contact from './components/Contact';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <AIPersona />
      </main>
      
      <Contact />
      
      {/* Scroll Indicator / Progress */}
      <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-slate-900">
        <div 
          className="h-full bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)] transition-all duration-150"
          id="scroll-progress"
          style={{ width: '0%' }}
        />
      </div>

      <script>
        {`
          window.addEventListener('scroll', () => {
            const h = document.documentElement, 
                  b = document.body,
                  st = 'scrollTop',
                  sh = 'scrollHeight';
            const percent = (h[st]||b[st]) / ((h[sh]||b[sh]) - h.clientHeight) * 100;
            const bar = document.getElementById('scroll-progress');
            if (bar) bar.style.width = percent + '%';
          });
        `}
      </script>
    </div>
  );
};

export default App;
