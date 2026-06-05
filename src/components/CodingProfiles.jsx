import { motion } from "framer-motion";
import { Award, Code2, Trophy, Star, ExternalLink, Activity, Medal } from "lucide-react";

export default function CodingProfiles() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="profiles" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Coding Profiles & Milestones
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          Competitive programming and daily practice statistics showing problem-solving metrics and algorithmic performance.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* LeetCode Card */}
        <motion.div
          variants={cardVariants}
          className="glass-card rounded-2xl p-6 md:p-8 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/35 hover:scale-[1.01] transition-all duration-300 relative group overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-full blur-2xl group-hover:bg-yellow-500/10 transition-colors pointer-events-none" />
          
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-500 shadow-md">
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-11.75 11.76a1.377 1.377 0 0 0 0 1.95l1.96 1.96a1.377 1.377 0 0 0 1.95 0l11.75-11.76a1.377 1.377 0 0 0 0-1.95L14.475.414A1.378 1.378 0 0 0 13.483 0zm5.09 3.02a1.377 1.377 0 0 0-.96.415l-1.93 1.93a1.377 1.377 0 0 0 0 1.95l4.47 4.47a1.377 1.377 0 0 0 1.95 0l1.93-1.93a1.377 1.377 0 0 0 0-1.95l-4.47-4.47a1.375 1.375 0 0 0-.99-.415zM2.73 15.74a1.377 1.377 0 0 0-.96.415l-1.35 1.36a1.377 1.377 0 0 0 0 1.95l4.47 4.47a1.377 1.377 0 0 0 1.95 0l1.35-1.36a1.377 1.377 0 0 0 0-1.95l-4.47-4.47a1.37 1.37 0 0 0-.99-.415z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors">LeetCode</h4>
                <p className="text-xs text-brand-subtext font-mono">leetcode.com/balamurali06</p>
              </div>
            </div>
            
            <a 
              href="https://leetcode.com/balamurali06/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#121220] border border-white/5 text-brand-subtext hover:text-white hover:border-brand-purple/40 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="44" stroke="rgba(234, 179, 8, 0.05)" strokeWidth="8" fill="transparent" />
                  <motion.circle 
                    cx="56" cy="56" r="44" 
                    stroke="#EAB308" 
                    strokeWidth="8" 
                    fill="transparent" 
                    strokeDasharray={276}
                    initial={{ strokeDashoffset: 276 }}
                    whileInView={{ strokeDashoffset: 276 - (276 * 400) / 1000 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black text-white font-display">400+</span>
                  <span className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Solved</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <Trophy size={16} className="text-yellow-500 shrink-0" />
                <div>
                  <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Max Rating</div>
                  <div className="text-base font-bold text-white">1682 <span className="text-xs text-brand-highlight font-semibold font-mono">(Top 15%)</span></div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Star size={16} className="text-yellow-500 shrink-0" />
                <div>
                  <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Status</div>
                  <div className="text-sm font-semibold text-white">Active Contestant</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SkillRack Card */}
        <motion.div
          variants={cardVariants}
          className="glass-card rounded-2xl p-6 md:p-8 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/35 hover:scale-[1.01] transition-all duration-300 relative group overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full blur-2xl group-hover:bg-brand-purple/10 transition-colors pointer-events-none" />
          
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-highlight shadow-md">
                <Code2 size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white group-hover:text-brand-highlight transition-colors">SkillRack</h4>
                <p className="text-xs text-brand-subtext font-mono">skillrack.com/balamurali</p>
              </div>
            </div>
            
            <a 
              href="https://www.skillrack.com/faces/resume.xhtml?id=514369&key=24e58d96f2bed36f56a086a059aafb9b8ccff0d7" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#121220] border border-white/5 text-brand-subtext hover:text-white hover:border-brand-purple/40 transition-colors"
            >
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="44" stroke="rgba(139, 92, 246, 0.05)" strokeWidth="8" fill="transparent" />
                  <motion.circle 
                    cx="56" cy="56" r="44" 
                    stroke="#8B5CF6" 
                    strokeWidth="8" 
                    fill="transparent" 
                    strokeDasharray={276}
                    initial={{ strokeDashoffset: 276 }}
                    whileInView={{ strokeDashoffset: 276 - (276 * 1000) / 1300 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black text-white font-display">1000+</span>
                  <span className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Solved</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <Trophy size={16} className="text-brand-purple shrink-0" />
                <div>
                  <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Solve Rank</div>
                  <div className="text-base font-bold text-white">Gold Tier Consistency</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Award size={16} className="text-brand-purple shrink-0" />
                <div>
                  <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">Consistency</div>
                  <div className="text-sm font-semibold text-white">Active Daily Solver</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Milestones Card */}
        <motion.div
          variants={cardVariants}
          className="glass-card rounded-2xl p-6 md:p-8 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/35 hover:scale-[1.01] transition-all duration-300 relative group overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/5 rounded-full blur-2xl group-hover:bg-brand-purple/10 transition-colors pointer-events-none" />
          
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-highlight shadow-md">
                <Medal size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white group-hover:text-brand-highlight transition-colors">Achievements</h4>
                <p className="text-xs text-brand-subtext font-mono">Contests & Platforms</p>
              </div>
            </div>
          </div>

          <div className="space-y-5 pt-2">
            <div className="flex items-start gap-3">
              <Trophy size={16} className="text-brand-highlight mt-1 shrink-0" />
              <div>
                <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">IESA DeepTech Hackathon 2026</div>
                <div className="text-sm font-bold text-white">Top 30 Finalist</div>
                <div className="text-xs text-brand-subtext/80 mt-0.5">Ranked among top 30 out of 532 national submissions.</div>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-brand-purple/5 pt-3">
              <Activity size={16} className="text-brand-highlight mt-1 shrink-0" />
              <div>
                <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">CodeChef</div>
                <div className="text-sm font-bold text-white">Rating: 814</div>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-brand-purple/5 pt-3">
              <Award size={16} className="text-brand-highlight mt-1 shrink-0" />
              <div>
                <div className="text-[10px] text-brand-subtext/60 uppercase font-semibold font-mono tracking-wider">HackerRank Certifications</div>
                <div className="text-xs font-semibold text-brand-subtext/90 space-y-0.5 mt-1">
                  <div>• C Language: <span className="text-brand-highlight font-bold font-mono">4 Stars ★</span></div>
                  <div>• Python & SQL: <span className="text-brand-highlight font-bold font-mono">2 Stars ★</span></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

