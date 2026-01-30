
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-4 block">Chronology</span>
          <h2 className="serif text-4xl font-bold">Professional Odyssey</h2>
        </div>
        
        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="relative pl-8 border-l border-slate-800 group">
              <div className="absolute top-0 -left-[5px] w-[9px] h-[9px] bg-indigo-600 rounded-full group-hover:scale-150 transition-transform" />
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                <span className="text-slate-500 font-medium text-sm tabular-nums">{exp.period}</span>
              </div>
              <div className="text-indigo-400 font-medium mb-4">{exp.role}</div>
              <p className="text-slate-400 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
