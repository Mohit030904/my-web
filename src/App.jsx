import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  PenTool, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Linkedin, 
  Github, 
  ChevronRight, 
  X,
  Wrench,
  Database,
  Download,
  User,
  Calendar,
  Activity,
  Menu,
  Phone,
  Code,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import data from the separate file
import { personalInfo, skills, experience, projects } from './data/data';

// --- COMPONENTS ---

const SectionTitle = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 bg-orange-500 rounded text-white">
      <Icon size={24} />
    </div>
    <h2 className="text-3xl font-bold text-white uppercase tracking-wider">{title}</h2>
  </div>
);

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  // Animation Variants for staggered content
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2 
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const status = project.fullDetails.status || 'Completed';
  
  const getStatusStyle = (currentStatus) => {
  
    const s = currentStatus.toLowerCase();
    
    if (s.includes('progress') || s.includes('ongoing')) {
      return { text: 'text-blue-400', dot: 'bg-blue-500' };
    }
    if (s.includes('hold') || s.includes('pause')) {
      return { text: 'text-yellow-400', dot: 'bg-yellow-500' };
    }
    if (s.includes('completed') || s.includes('done')) {
      return { text: 'text-green-400', dot: 'bg-green-500' };
    }
  
    return { text: 'text-slate-400', dot: 'bg-slate-500' };
  };

  const statusStyle = getStatusStyle(status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-[#0f0f1e] w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl relative flex flex-col border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* --- 1. Header Section (Sticky) --- */}
        <div className="relative h-64 shrink-0 overflow-hidden bg-slate-900 group">
          {/* Close Button - Floating */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 z-20 p-2 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-orange-500 hover:border-orange-500 transition-all duration-300"
          >
            <X size={20} />
          </button>

          {/* Background Gradient/Color */}
          <div className={`absolute inset-0 opacity-60 bg-gradient-to-br ${
             project.category === 'CAD' ? 'from-orange-900 via-slate-900 to-black' :
             project.category === 'Analysis' ? 'from-blue-900 via-slate-900 to-black' :
             'from-green-900 via-slate-900 to-black'
          }`} />

          {/* Animated Blueprint Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-30" 
            style={{ 
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} 
          />
          
          {/* Rotating Gear Decoration */}
          <Settings 
            size={180} 
            className="absolute -right-10 -top-10 text-white/5 animate-[spin_10s_linear_infinite]" 
          />

          {/* Title Content */}
          <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-[#0f0f1e] via-[#0f0f1e]/80 to-transparent z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                  {project.category}
                </span>
                {/* <span className="text-slate-400 text-xs font-mono border border-white/10 px-2 py-1 rounded bg-black/30">
                  ID: {project.id < 10 ? `0${project.id}` : project.id}
                </span> */}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{project.title}</h3>
            </motion.div>
          </div>
        </div>

        {/* --- 2. Scrollable Content Section --- */}
        <div className="overflow-y-auto custom-scrollbar p-8 bg-[#0f0f1e]">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            
            {/* Metadata Row */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pb-6 border-b border-white/5">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold flex items-center gap-2">
                  <User size={12} /> Role
                </span>
                <span className="text-sm text-slate-300 font-medium">Lead Engineer</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold flex items-center gap-2">
                  <Calendar size={12} /> Timeline
                </span>
                <span className="text-sm text-slate-300 font-medium">{project.fullDetails.time}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-bold flex items-center gap-2">
                  <Activity size={12} /> Status
                </span>
                <span className={`text-sm font-medium flex items-center gap-2 ${statusStyle.text}`}>
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${statusStyle.dot}`} />
                  {status}
                </span>
              </div>
            </motion.div>

            {/* Problem Statement */}
            <motion.div variants={itemVariants} className="bg-white/5 rounded-xl p-6 border border-white/5 hover:border-white/10 transition-colors">
              <h4 className="flex items-center gap-3 text-lg font-bold text-white mb-4">
                <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
                  <Wrench size={20} />
                </div>
                The Challenge
              </h4>
              <p className="text-slate-300 leading-relaxed">{project.fullDetails.problem}</p>
            </motion.div>

            {/* Engineering Solution */}
            <motion.div variants={itemVariants} className="bg-white/5 rounded-xl p-6 border border-white/5 hover:border-white/10 transition-colors">
              <h4 className="flex items-center gap-3 text-lg font-bold text-white mb-4">
                <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                  <PenTool size={20} />
                </div>
                Engineering Approach
              </h4>
              <p className="text-slate-300 leading-relaxed">{project.fullDetails.solution}</p>
            </motion.div>

            {/* Tech Stack Pills */}
            <motion.div variants={itemVariants}>
               <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Technologies Used</h4>
               <div className="flex flex-wrap gap-2">
                {project.fullDetails.techStack.map((tech, idx) => (
                  <span 
                    key={idx} 
                    className="px-4 py-2 bg-[#0a0a16] border border-white/10 text-slate-300 text-sm font-medium rounded-lg hover:border-orange-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(249,115,22,0.1)] transition-all cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Outcome */}
            <motion.div variants={itemVariants} className="relative pl-6 border-l-2 border-green-500/50">
              <h4 className="flex items-center gap-2 text-lg font-bold text-white mb-2">
                <GraduationCap size={20} className="text-green-500" /> 
                Final Outcome
              </h4>
              <p className="text-slate-300 leading-relaxed">{project.fullDetails.outcome}</p>
            </motion.div>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

const SkillCard = ({ title, icon: Icon, color, skills, delay }) => {
  // Color maps for dynamic styling based on the 'color' prop
  const colors = {
    orange: {
      border: 'group-hover:border-orange-500/50',
      glow: 'group-hover:shadow-orange-500/20',
      icon: 'text-orange-500',
      bar: 'bg-gradient-to-r from-orange-600 to-orange-400',
      bgIcon: 'bg-orange-500/10'
    },
    blue: {
      border: 'group-hover:border-blue-500/50',
      glow: 'group-hover:shadow-blue-500/20',
      icon: 'text-blue-500',
      bar: 'bg-gradient-to-r from-blue-600 to-cyan-400',
      bgIcon: 'bg-blue-500/10'
    },
    green: {
      border: 'group-hover:border-green-500/50',
      glow: 'group-hover:shadow-green-500/20',
      icon: 'text-green-500',
      bar: 'bg-gradient-to-r from-green-600 to-emerald-400',
      bgIcon: 'bg-green-500/10'
    }
  };

  const theme = colors[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay, duration: 0.5 }}
      className={`bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10 ${theme.border} hover:shadow-2xl ${theme.glow} transition-all duration-500 group relative overflow-hidden`}
    >
      {/* Background Glow Blob */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 ${theme.bgIcon} blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

      {/* Header */}
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className={`p-3 rounded-xl ${theme.bgIcon} border border-white/5`}>
          <Icon className={`${theme.icon} w-6 h-6`} />
        </div>
        <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-white transition-colors">{title}</h3>
      </div>

      {/* Skills List */}
      <div className="space-y-5 relative z-10">
        {skills.map((skill, index) => (
          <SkillItem key={skill} name={skill} theme={theme} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

const SkillItem = ({ name, theme, index }) => {
  // Generate a random width between 75% and 95% for visual variety since we don't have exact data
  const randomWidth = Math.floor(Math.random() * (95 - 75 + 1) + 75);

  return (
    <div className="group/item">
      <div className="flex justify-between items-end mb-2">
        <span className="text-slate-400 font-medium text-sm group-hover/item:text-white transition-colors duration-300">
          {name}
        </span>
        <span className="text-xs font-mono text-slate-600 group-hover/item:text-slate-400 opacity-0 group-hover/item:opacity-100 transition-opacity transform translate-x-2 group-hover/item:translate-x-0">
          {randomWidth}%
        </span>
      </div>
      
      {/* Progress Bar Container */}
      <div className="h-2 w-full bg-slate-800/50 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${randomWidth}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
          className={`h-full ${theme.bar} relative`}
        >
          {/* Shimmer Effect on Bar */}
          <div className="absolute top-0 left-0 bottom-0 w-full bg-gradient-to-red from-transparent via-white/30 to-transparent -translate-x-full group-hover/item:animate-[shimmer_1.5s_infinite]" />
        </motion.div>
      </div>
    </div>
  );
};


const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group relative bg-[#0f0f1e] rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/10 transition-all cursor-pointer flex flex-col h-full"
    >
      {/* --- Image / Visual Area --- */}
      <div className="relative h-56 overflow-hidden bg-slate-900">
        
        {/* Dynamic Gradient Background based on category (simulated) */}
        <div className={`absolute inset-0 opacity-40 bg-gradient-to-br ${
          project.category === 'CAD' ? 'from-orange-900 to-slate-900' :
          project.category === 'Analysis' ? 'from-blue-900 to-slate-900' :
          'from-green-900 to-slate-900'
        }`} />

        {/* Engineering Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
          }} 
        />

        {/* Floating Background Icon (Rotates on Hover) */}
        <Settings 
          className="absolute -right-8 -bottom-8 text-white/5 w-40 h-40 group-hover:rotate-90 transition-transform duration-700 ease-in-out" 
          strokeWidth={1}
        />

        {/* Category Tag */}
        <div className="absolute top-4 right-4 z-10">
          <span className="px-3 py-1 text-xs font-bold tracking-wider uppercase text-white bg-black/50 backdrop-blur-md border border-white/10 rounded-full">
            {project.category}
          </span>
        </div>

        {/* Title Overlay (Slide up on hover) */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0f0f1e] to-transparent z-10">
           {/* You can put a small icon or status here if needed */}
        </div>
      </div>

      {/* --- Content Area --- */}
      <div className="p-6 flex flex-col flex-grow relative z-20 bg-[#0f0f1e]">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
          {project.summary}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
          <span className="text-xs font-mono text-slate-500">
            
          </span>
          <div className="flex items-center gap-2 text-orange-400 text-sm font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
            <span>View Specs</span>
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FilterButton = ({ active, label, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
      active 
        ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/25' 
        : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
    }`}
  >
    {label}
  </button>
);

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  // Background Grid Pattern (Modified for dark mode)
  const bgGrid = {
    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)',
    backgroundSize: '30px 30px'
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050511] font-sans text-slate-300 selection:bg-orange-500/30 overflow-x-hidden">
      
      {/* --- GLOBAL BACKGROUND GLOWS (Fixed to stay visible during scroll) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-[#050511]/80 backdrop-blur-md text-white z-40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <Settings className="text-purple-500 animate-spin-slow" />
            <span className="font-mono">My Portfolio</span>
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            {['About', 'Projects', 'Skills', 'Experience','Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-purple-400 transition-colors uppercase tracking-wide"
              >
                {item}
              </button>
            ))}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-slate-300">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              exit={{ height: 0 }}
              className="md:hidden bg-[#050511] border-b border-white/5 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                  <button 
                    key={item} 
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-left text-slate-300 hover:text-purple-500 font-medium py-2"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HEADER --- */}
      <header className="relative min-h-screen pt-32 pb-20 px-6 overflow-hidden flex flex-col justify-center z-10" id="about">
        
        <div className="max-w-6xl mx-auto w-full relative z-10">
          
          {/* Top Section: Avatar & Intro Text Side-by-Side */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-16 mb-16">
            
            {/* Left: Avatar with Arrow */}
            <div className="relative shrink-0 mt-8 md:mt-0">
               {/* "Hello! I Am..." Arrow Label */}
               <motion.div 
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.5 }}
                 className="absolute -top-16 -right-12 z-20 hidden md:block"
               >
                 <svg width="140" height="80" viewBox="0 0 140 80" fill="none" className="text-slate-500">
                   <path d="M130 10 C 100 50, 60 20, 30 60" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="3 3"/>
                   <path d="M30 60 L 38 52 M 30 60 L 40 65" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
                 </svg>
                 <span className="absolute top-0 right-0 text-slate-400 font-handwriting text-sm whitespace-nowrap transform -rotate-6">
                   Hello! I Am <span className="text-purple-400 font-bold">{personalInfo.name.split(' ')[0]}</span>
                 </span>
               </motion.div>

              {/* Avatar Frame */}
              <div className="relative w-64 h-64 md:w-72 md:h-72 p-[2px] rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:bg-gradient-to-br hover:from-pink-500 hover:via-purple-500 hover:to-blue-500" >
                <div className="w-full h-full bg-[#0a0a1a] rounded-2xl overflow-hidden relative flex items-end justify-center">
                   <img 
                      src="/logo.jpeg"
                      alt="Avatar"
                      className="w-[99%] rounded-2xl object-contain drop-shadow-2xl z-10 relative "
                   />
                   <div className="absolute bottom-0 w-3/4 h-3 bg-slate-800 rounded-t-lg z-0"></div>
                </div>
              </div>
            </div>

            {/* Right: "Judges a book..." Text */}
            <div className="pt-4 text-center md:text-left">
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-slate-400 text-lg mb-2 font-medium"
              >
                An Engineer who
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white">
                  Judges a machine <br />
                  <span className="text-white">by its </span>
                  <span className="relative inline-block text-purple-400 font-serif italic mx-2 z-10">
                    mechanism...
                    <svg className="absolute -inset-2 w-[110%] h-[120%] -z-10 text-white" viewBox="0 0 200 80" fill="none">
                      <ellipse cx="100" cy="40" rx="95" ry="35" stroke="currentColor" strokeWidth="1.5" transform="rotate(-2 100 40)"/>
                    </svg>
                  </span>
                </h1>
              </motion.div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-slate-500 text-sm mt-4 italic max-w-md mx-auto md:mx-0"
              >
                Because if the mechanism does not perform, aesthetics are irrelevant.
              </motion.p>
            </div>
          </div>

          {/* Bottom Section: Main Role & Bio */}
          <div className="max-w-4xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              I'm {personalInfo.name}, <br />
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-white relative">
                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-75"></div>
              </div>
              <span className="text-sm font-medium tracking-wide text-white">Mechanical Engineering Student, IIT PATNA</span>
            </motion.div>
          
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-3 text-lg md:text-xl text-slate-300 mb-8"
            >
              <span>Currently, Captain at</span>
              <a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold group">
                IITP Motorsports <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-slate-400 leading-relaxed text-lg max-w-2xl mb-10"
            >
              A self-taught designer and engineer, functioning in the Formula Student circuit for 2+ years now. 
              I make meaningful and robust mechanical designs that create an equilibrium between user needs and business goals.
            </motion.p>

            {/* Socials */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4"
            >
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-purple-600/20 border border-white/10 rounded-full transition-all group">
                <Mail size={18} className="text-purple-400" />
                <span className="text-sm font-medium text-slate-300 group-hover:text-white">Email Me</span>
              </a>
              <a href="https://www.linkedin.com/in/mohit-meena-768495291" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/Mohit030904" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                <Github size={20} />
              </a>
            </motion.div>
          </div>
        </div>
      </header>
      {/* --- END HEADER --- */}
<section className="py-24 px-6 relative z-10 bg-[#050511]" id="projects">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <SectionTitle title="Engineering Projects" icon={Database} />
              <p className="text-slate-400 mt-2 max-w-lg">
                A selection of technical problems I've solved using mechanical design, simulation, and software engineering.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3">
              {['All', 'CAD', 'Analysis', 'Coding'].map((category) => (
                <FilterButton 
                  key={category}
                  label={category} 
                  active={activeFilter === category} 
                  onClick={() => setActiveFilter(category)} 
                />
              ))}
            </div>
          </div>
          
          {/* Projects Grid with Animation */}
          <motion.div 
            layout 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {projects
                .filter(project => activeFilter === 'All' || project.category.includes(activeFilter))
                .map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onClick={() => setSelectedProject(project)} 
                  />
                ))
              }
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      
      {/* Skills Section */}
      <section className="py-24 px-6 relative z-10 overflow-hidden" style={bgGrid} id="skills">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Skills & Tools" icon={Cpu} />
          
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* CAD Column - Orange Theme */}
            <SkillCard 
              title="CAD & Design" 
              icon={PenTool} 
              color="orange" 
              skills={skills.cad} 
              delay={0}
            />

            {/* Analysis Column - Blue Theme */}
            <SkillCard 
              title="Simulation (FEA/CFD)" 
              icon={Settings} 
              color="blue" 
              skills={skills.analysis} 
              delay={0.2}
            />

            {/* Coding Column - Green Theme */}
            <SkillCard 
              title="Coding & Prototyping" 
              icon={Code} 
              color="green" 
              skills={[...skills.prototyping, ...skills.coding]} 
              delay={0.4}
            />

          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-20 px-6 relative z-10" id="experience">
        <div className="max-w-6xl mx-auto">
          <SectionTitle title="Experience & Leadership" icon={Briefcase} />
          
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
            {experience.map((exp, index) => (
              <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                {/* Icon Dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#050511] bg-slate-800 text-orange-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:static z-10">
                  <Briefcase size={16} />
                </div>
                
                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10 ml-16 md:ml-0 hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                    <span className="text-xs font-mono py-1 px-2 bg-white/10 border border-white/5 rounded text-slate-300">{exp.period}</span>
                  </div>
                  <h4 className="text-orange-500 font-medium mb-3">{exp.company}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}


 
     {/* Contact Section */}
      <section className="py-20 px-6 relative z-10 " id="contact">
        <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-10 md:p-14 text-center">
          
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-white relative">
                <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-75"></div>
              </div>
              <span className="text-xl font-large tracking-wide text-white">Let's Connect </span>
            </motion.div>
            
            {/* Contact Details - Centered Block */}
            <div className="flex flex-col gap-6 items-center mb-10">
              
              {/* EMAIL - Clickable */}
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 text-slate-300 bg-white/5 px-6 py-3 rounded-full border border-white/5 hover:border-orange-500/50 hover:bg-white/10 hover:text-white transition-all w-full md:w-auto justify-center md:justify-start min-w-[300px] cursor-pointer group"
              >
                <Mail className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <span className="font-medium">{personalInfo.email}</span>
              </a>
              
              {/* PHONE - Clickable */}
              <a 
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-4 text-slate-300 bg-white/5 px-6 py-3 rounded-full border border-white/5 hover:border-orange-500/50 hover:bg-white/10 hover:text-white transition-all w-full md:w-auto justify-center md:justify-start min-w-[300px] cursor-pointer group"
              >
                <Phone className="text-orange-500 shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <span className="font-medium">{personalInfo.phone}</span>
              </a>
              
              {/* LOCATION - Static */}
              <div className="flex items-center gap-4 text-slate-300 bg-white/5 px-6 py-3 rounded-full border border-white/5 hover:border-orange-500/50 transition-colors w-full md:w-auto justify-center md:justify-start min-w-[300px]">
                <Briefcase className="text-orange-500 shrink-0" size={20} />
                <span className="font-medium">{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex justify-center gap-6">
              <a 
                href="https://www.linkedin.com/in/mohit-meena-768495291" 
                className="p-4 bg-white/5 rounded-full border border-white/10 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-slate-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/Mohit030904" 
                className="p-4 bg-white/5 rounded-full border border-white/10 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-slate-400"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
            </div>

          </div>
        </div>
      </section>

      <footer className="bg-[#050511] text-slate-500 py-8 text-center text-sm border-t border-white/5 relative z-10">
        <p>&copy; {new Date().getFullYear()} {personalInfo.name}. Built with React & Tailwind.</p>
      </footer>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}