
import React from 'react';
import { SKILLS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-4 block">Our Narrative</span>
            <h2 className="serif text-4xl md:text-5xl font-bold mb-8">Pioneering with purpose and precision.</h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              My journey began at the intersection of logic and imagination. I believe software is more than lines of code; it's a medium for solving the world's most elegant problems.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              When I'm not architecting systems, you'll find me exploring minimalist architecture, diving into philosophy, or experimenting with generative art. I strive for excellence in every pixel.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div className="text-3xl font-bold text-white mb-1">12+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Premium Projects</div>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div className="text-3xl font-bold text-white mb-1">4.0</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">GPA Performance</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILLS.map((skill, index) => (
              <div 
                key={skill.name}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-800/50 transition-all group"
              >
                <div className="text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                  {skill.icon}
                </div>
                <h3 className="text-white font-medium mb-4">{skill.name}</h3>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
