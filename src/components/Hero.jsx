import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const roles = [
  "AI Developer",
  "Machine Learning Enthusiast",
  "Data Science Enthusiast",
  "Problem Solver"
];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = roles[currentRoleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 30);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 70);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Modern print function as a cool backup if resume is downloaded
  const handleDownloadResume = () => {
    window.print();
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Hero Copy */}
        <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-highlight text-xs font-semibold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-brand-highlight animate-ping"></span>
            Open to internships & opportunities
          </motion.div>

          <div className="space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl font-medium text-brand-subtext/80 font-mono"
            >
              Hi there, I'm
            </motion.h2>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-display"
            >
              Balamurali S
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-12 flex items-center"
            >
              <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-brand-purple via-[#A78BFA] to-brand-highlight bg-clip-text text-transparent">
                {currentText}
                <span className="w-1.5 h-6 bg-brand-highlight ml-1 inline-block animate-pulse align-middle" />
              </p>
            </motion.div>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-base sm:text-lg text-brand-subtext max-w-xl leading-relaxed"
          >
            Passionate about building AI-powered applications that solve real-world problems. Specialized in machine learning models, intelligent agent frameworks, and advanced data visualizations.
          </motion.p>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, "#projects")}
              className="group px-6 py-3 rounded-full bg-gradient-to-r from-brand-purple to-brand-highlight text-white font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-brand-purple/20 transition-all duration-300"
            >
              View Projects 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://canva.link/fz502g1arqsulxx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-brand-purple/20 bg-brand-card/45 backdrop-blur-md text-brand-subtext font-semibold flex items-center gap-2 hover:text-white hover:border-brand-purple/50 transition-all duration-300"
            >
              View Resume 
              <ExternalLink size={18} />
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="px-6 py-3 rounded-full border border-transparent text-brand-subtext font-semibold flex items-center hover:text-white transition-colors duration-300"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center gap-4 pt-4"
          >
            <a 
              href="https://github.com/Balamurali-ai" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-11 h-11 rounded-full border border-brand-purple/10 flex items-center justify-center bg-brand-card/30 text-brand-subtext hover:text-white hover:border-brand-purple/40 hover:bg-brand-purple/5 transition-all"
            >
              <FaGithub size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/balamurali-s-482a75333/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-11 h-11 rounded-full border border-brand-purple/10 flex items-center justify-center bg-brand-card/30 text-brand-subtext hover:text-white hover:border-brand-purple/40 hover:bg-brand-purple/5 transition-all"
            >
              <FaLinkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* Neural Network SVG Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center relative"
        >
          <div className="w-full max-w-[400px] aspect-square relative flex items-center justify-center">
            {/* Soft Backing Glow */}
            <div className="absolute inset-0 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

            {/* Glowing SVG Lattice */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-brand-purple/30">
              <defs>
                <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#C084FC" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Connections (Lines) */}
              <motion.line x1="20" y1="20" x2="50" y2="35" stroke="currentColor" strokeWidth="0.5" />
              <motion.line x1="20" y1="20" x2="30" y2="60" stroke="currentColor" strokeWidth="0.5" />
              
              <motion.line x1="50" y1="35" x2="80" y2="25" stroke="currentColor" strokeWidth="0.5" />
              <motion.line x1="50" y1="35" x2="45" y2="75" stroke="currentColor" strokeWidth="0.5" />
              
              <motion.line x1="30" y1="60" x2="45" y2="75" stroke="currentColor" strokeWidth="0.5" />
              <motion.line x1="30" y1="60" x2="70" y2="65" stroke="currentColor" strokeWidth="0.5" />
              
              <motion.line x1="80" y1="25" x2="70" y2="65" stroke="currentColor" strokeWidth="0.5" />
              <motion.line x1="45" y1="75" x2="70" y2="65" stroke="currentColor" strokeWidth="0.5" />

              {/* Pulse Effects */}
              <circle cx="0" cy="0" r="1" fill="#C084FC" filter="url(#glow)">
                <animateMotion 
                  dur="4s" 
                  repeatCount="indefinite" 
                  path="M20,20 L50,35 L45,75" 
                />
              </circle>
              <circle cx="0" cy="0" r="1" fill="#8B5CF6" filter="url(#glow)">
                <animateMotion 
                  dur="6s" 
                  repeatCount="indefinite" 
                  path="M80,25 L50,35 L30,60" 
                />
              </circle>

              {/* Core Nodes */}
              <motion.circle 
                cx="20" cy="20" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 3.5 }}
                animate={{ r: [3.5, 4.5, 3.5] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              />
              <motion.circle 
                cx="50" cy="35" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 4.5 }}
                animate={{ r: [4.5, 5.5, 4.5] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.circle 
                cx="80" cy="25" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 3 }}
                animate={{ r: [3, 4, 3] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 1 }}
              />
              <motion.circle 
                cx="30" cy="60" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 4 }}
                animate={{ r: [4, 5, 4] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.2 }}
              />
              <motion.circle 
                cx="45" cy="75" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 3.5 }}
                animate={{ r: [3.5, 4.5, 3.5] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", delay: 0.8 }}
              />
              <motion.circle 
                cx="70" cy="65" 
                fill="url(#purpleGrad)" 
                filter="url(#glow)"
                initial={{ r: 5 }}
                animate={{ r: [5, 6, 5] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.4 }}
              />
            </svg>

            {/* Neural Matrix Decorative HUD */}
            <div className="absolute top-4 right-4 bg-brand-card/75 border border-brand-purple/20 rounded-md px-2.5 py-1 text-[9px] font-mono text-brand-highlight/80 backdrop-blur-sm shadow-md">
              MODE: AGENT_AI_ENG
            </div>
            <div className="absolute bottom-6 left-6 bg-brand-card/75 border border-brand-purple/20 rounded-md px-2.5 py-1 text-[9px] font-mono text-brand-subtext/80 backdrop-blur-sm shadow-md">
              ACC: 99.82%
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
