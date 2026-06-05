import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loader({ onComplete }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState(0);
  
  const consoleLines = [
    "systemctl start neural-engine.service",
    "loading developer_identity.json...",
    "import { MachineLearning, GenerativeAI } from 'balamurali';",
    "status: SUCCESS. Launching portfolio..."
  ];

  useEffect(() => {
    if (phase >= consoleLines.length) {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }

    let currentLine = consoleLines[phase];
    let charIndex = 0;
    
    const interval = setInterval(() => {
      setText(prev => prev + currentLine[charIndex]);
      charIndex++;
      if (charIndex >= currentLine.length) {
        clearInterval(interval);
        setTimeout(() => {
          setText(prev => prev + "\n");
          setPhase(prev => prev + 1);
        }, 200);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [phase]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0F0F1A] font-mono text-sm px-6"
    >
      <div className="w-full max-w-lg glass-card rounded-lg p-5 border border-brand-purple/20 shadow-2xl relative overflow-hidden bg-brand-card/90">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 border-b border-brand-purple/10 pb-3 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          <span className="text-brand-subtext/40 text-xs ml-2">guest@balamurali: ~</span>
        </div>
        
        {/* Terminal Content */}
        <div className="text-left min-h-[120px] whitespace-pre-wrap leading-relaxed text-brand-subtext">
          <span className="text-brand-highlight">$&nbsp;</span>
          {text}
          <motion.span 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-4 bg-brand-highlight ml-0.5 align-middle"
          />
        </div>
      </div>
    </motion.div>
  );
}
