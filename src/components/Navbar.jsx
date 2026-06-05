import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Profiles", href: "#profiles" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(l => l.href.substring(1));
      let current = "home";
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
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

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0F0F1A]/85 backdrop-blur-md border-b border-brand-purple/10">
      {/* Scroll Progress Bar */}
      <motion.div 
        id="scroll-progress"
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-purple to-brand-highlight origin-left"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="flex items-center gap-2 font-display font-extrabold text-xl tracking-tight text-white group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-purple to-brand-highlight flex items-center justify-center shadow-lg shadow-brand-purple/20 group-hover:scale-105 transition-transform duration-300">
            <Terminal size={18} className="text-white" />
          </div>
          <span className="bg-gradient-to-r from-white via-white to-brand-highlight bg-clip-text text-transparent group-hover:opacity-95 transition-opacity">
            Balamurali<span className="text-brand-purple font-black">.ai</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  isActive 
                    ? "text-brand-highlight font-semibold" 
                    : "text-brand-subtext hover:text-white hover:bg-brand-purple/5"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-brand-purple/10 border border-brand-purple/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden xl:block">
          <a
            href="#contact"
            onClick={(e) => handleClick(e, "#contact")}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-purple to-brand-highlight text-white text-sm font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-brand-purple/20 active:scale-95 transition-all duration-200"
          >
            Get In Touch
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="xl:hidden p-2 rounded-lg text-brand-subtext hover:text-white hover:bg-brand-purple/10 focus:outline-none transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="xl:hidden overflow-hidden border-t border-brand-purple/5 bg-[#0F0F1A]/95 backdrop-blur-lg"
      >
        <div className="px-4 py-6 space-y-3">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive 
                    ? "bg-brand-purple/10 border-l-4 border-brand-purple text-brand-highlight" 
                    : "text-brand-subtext hover:bg-brand-purple/5 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-4 border-t border-brand-purple/10">
            <a
              href="#contact"
              onClick={(e) => handleClick(e, "#contact")}
              className="block w-full text-center px-4 py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-highlight text-white font-semibold shadow-lg shadow-brand-purple/20"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
