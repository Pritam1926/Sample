
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-block px-3 py-1 rounded-full border border-slate-800 bg-slate-900/50 text-slate-400 text-xs font-bold uppercase tracking-widest mb-8 animate-fade-in">
            Class of 2025 • Stanford University
          </div>
          
          <h1 className="serif text-5xl md:text-8xl font-bold mb-8 leading-tight tracking-tight">
            Crafting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">Next Digital</span> Frontier.
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            {PERSONAL_INFO.bio}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#projects" 
              className="group px-8 py-4 bg-white text-slate-950 rounded-full font-semibold flex items-center transition-all hover:scale-105"
            >
              View Work
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-slate-800 text-white rounded-full font-semibold hover:bg-slate-900 transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-800 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-indigo-500 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
