
import React from 'react';
import { Project, Skill, Experience } from './types';
import { 
  Code2, 
  Palette, 
  Globe, 
  Database, 
  Cpu, 
  Sparkles,
  Github,
  Linkedin,
  Twitter,
  Mail
} from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Julian Sterling",
  title: "Full Stack Engineer & Creative Designer",
  bio: "A senior computer science student at Stanford University, blending technical rigor with aesthetic precision. I build high-performance web applications that don't just work—they inspire.",
  email: "hello@juliansterling.dev",
  location: "San Francisco, CA",
  socials: [
    { name: 'GitHub', icon: <Github size={20} />, url: '#' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: '#' },
    { name: 'Twitter', icon: <Twitter size={20} />, url: '#' },
  ]
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: "Aetherial OS",
    category: "Software Design",
    description: "A futuristic operating system concept focusing on spatial computing and seamless data visualization.",
    image: "https://picsum.photos/seed/aether/800/600",
    tags: ["React", "Three.js", "WebAssembly"],
    link: "#"
  },
  {
    id: '2',
    title: "Lumina Marketplace",
    category: "Fintech",
    description: "An high-end NFT marketplace designed for minimalist digital art collectors with gas-optimized smart contracts.",
    image: "https://picsum.photos/seed/lumina/800/600",
    tags: ["Solidity", "Next.js", "Tailwind"],
    link: "#"
  },
  {
    id: '3',
    title: "Verve Analytics",
    category: "Data Science",
    description: "Predictive analytics dashboard for sustainable energy consumption in smart cities.",
    image: "https://picsum.photos/seed/verve/800/600",
    tags: ["Python", "D3.js", "TensorFlow"],
    link: "#"
  }
];

export const SKILLS: Skill[] = [
  { name: "Frontend Architecture", level: 95, icon: <Globe size={20} /> },
  { name: "System Design", level: 88, icon: <Cpu size={20} /> },
  { name: "UI/UX Motion", level: 92, icon: <Palette size={20} /> },
  { name: "Cloud Infrastructure", level: 85, icon: <Database size={20} /> },
  { name: "GenAI Integration", level: 90, icon: <Sparkles size={20} /> },
  { name: "TypeScript / Rust", level: 94, icon: <Code2 size={20} /> },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Linear Systems",
    role: "Engineering Intern",
    period: "Jun 2024 - Present",
    description: "Leading the development of a real-time collaboration engine using CRDTs and WebSockets."
  },
  {
    company: "Stanford AI Lab",
    role: "Research Assistant",
    period: "Sep 2023 - May 2024",
    description: "Explored prompt engineering techniques and fine-tuning small language models for creative writing."
  },
  {
    company: "Flux Agency",
    role: "Freelance Developer",
    period: "2022 - 2023",
    description: "Delivered premium digital solutions for boutique brands across Europe and North America."
  }
];
