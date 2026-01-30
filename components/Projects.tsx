
import React from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
            <h2 className="serif text-4xl md:text-5xl font-bold">Selected Works</h2>
          </div>
          <p className="text-slate-500 max-w-sm">
            A curated selection of experiments and client work focusing on high-end performance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-950 scale-50 group-hover:scale-100 transition-transform duration-500">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex gap-2 mb-2">
                    {project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-[10px] text-slate-500 font-bold uppercase tracking-widest px-2 py-0.5 border border-slate-800 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-500 mt-1">{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
