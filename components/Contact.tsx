
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="pt-24 pb-12 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          <div>
            <h2 className="serif text-5xl md:text-7xl font-bold mb-10">Let's craft something <span className="italic text-slate-500">extraordinary.</span></h2>
            <div className="space-y-6">
              <a 
                href={`mailto:${PERSONAL_INFO.email}`} 
                className="group flex items-center text-2xl font-light hover:text-indigo-400 transition-colors"
              >
                <Mail className="mr-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
                {PERSONAL_INFO.email}
              </a>
              <div className="flex space-x-6 pt-4">
                {PERSONAL_INFO.socials.map((social) => (
                  <a 
                    key={social.name}
                    href={social.url} 
                    className="p-3 border border-slate-800 rounded-full hover:bg-indigo-600 hover:border-indigo-600 transition-all text-slate-400 hover:text-white"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-slate-900/30 p-10 rounded-[40px] border border-slate-800">
            <h3 className="text-xl font-bold mb-8">Quick Inquiry</h3>
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Name</label>
                <input type="text" className="w-full bg-transparent border-b border-slate-800 py-3 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-slate-800 py-3 focus:outline-none focus:border-indigo-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Project Concept</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-slate-800 py-3 focus:outline-none focus:border-indigo-500 transition-colors resize-none" />
              </div>
              <button className="w-full py-5 bg-white text-slate-950 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center group hover:bg-indigo-50 transition-colors">
                Send Message
                <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={16} />
              </button>
            </form>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-900 gap-6">
          <div className="text-slate-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Julian Sterling. All Rights Reserved.
          </div>
          <div className="text-slate-600 text-xs uppercase tracking-widest font-bold">
            Designed for the future.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
