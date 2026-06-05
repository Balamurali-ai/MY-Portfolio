import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import confetti from "canvas-confetti";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill out all required fields.");
      return;
    }
    
    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Blast custom purple and highlight confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#8B5CF6", "#C084FC", "#FFFFFF"]
      });

      // Clear input fields
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      // Hide success notification after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Get In Touch
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          Interested in collaborating or discussing AI/Data Science opportunities? Feel free to reach out.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-brand-purple/10 bg-brand-card/20 space-y-6">
            <h4 className="text-lg font-bold text-white font-display">Contact Information</h4>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-brand-subtext">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-highlight shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-brand-subtext/50 uppercase font-mono tracking-wider font-bold">Email</div>
                  <a href="mailto:balamurali.s2024aids@sece.ac.in" className="text-sm hover:text-white transition-colors">
                    balamurali.s2024aids@sece.ac.in
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 text-brand-subtext">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-highlight shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-brand-subtext/50 uppercase font-mono tracking-wider font-bold">Location</div>
                  <span className="text-sm">
                    Coimbatore, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="glass-card rounded-2xl p-6 border border-brand-purple/10 bg-brand-card/20 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">Social Networks</h4>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Balamurali-ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121220] border border-white/5 text-sm text-brand-subtext hover:text-white hover:border-brand-purple/30 transition-all w-1/2 justify-center"
              >
                <FaGithub size={16} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/balamurali-s-482a75333/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121220] border border-white/5 text-sm text-brand-subtext hover:text-white hover:border-brand-purple/30 transition-all w-1/2 justify-center"
              >
                <FaLinkedin size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-2xl p-6 md:p-8 border border-brand-purple/10 bg-brand-card/25">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold font-mono text-brand-subtext/80 uppercase">Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[#121220] border border-brand-purple/10 focus:border-brand-purple/60 focus:outline-none text-white text-sm transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold font-mono text-brand-subtext/80 uppercase">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#121220] border border-brand-purple/10 focus:border-brand-purple/60 focus:outline-none text-white text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold font-mono text-brand-subtext/80 uppercase">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Opportunity / Collaboration Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-[#121220] border border-brand-purple/10 focus:border-brand-purple/60 focus:outline-none text-white text-sm transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold font-mono text-brand-subtext/80 uppercase">Message *</label>
                <textarea
                  required
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-[#121220] border border-brand-purple/10 focus:border-brand-purple/60 focus:outline-none text-white text-sm transition-all resize-none"
                />
              </div>

              {error && (
                <div className="text-xs font-mono font-semibold text-red-500 bg-red-500/10 border border-red-500/20 px-4 py-2 rounded-lg">
                  {error}
                </div>
              )}

              {isSubmitted && (
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-green-500 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-lg">
                  <CheckCircle size={16} />
                  Message transmitted successfully! Confetti launched.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-purple to-brand-highlight text-white text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {isSubmitting ? "TRANSMITTING..." : "SEND MESSAGE"}
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
