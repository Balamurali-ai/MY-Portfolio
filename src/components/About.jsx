import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react";

const education = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.Tech Artificial Intelligence & Data Science",
    score: "CGPA: 8.06*",
    period: "2024 - 2028",
    details: "Focusing on advanced machine learning algorithms, deep neural architectures, agentic systems, and comprehensive data modeling pipelines."
  },
  {
    institution: "Siwalik Matric Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    score: "Percentage: 96%",
    period: "2022 - 2024",
    details: "Majored in Mathematics, Physics, Chemistry, and Computer Science."
  },
  {
    institution: "Siwalik Matric Higher Secondary School",
    degree: "Secondary School Leaving Certificate (SSLC)",
    score: "Percentage: 93%",
    period: "2021 - 2022",
    details: "General school curriculum with specialization in science and mathematics."
  }
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start"
      >
        {/* Left Column: Bio & Overview */}
        <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Designing intelligence, building solutions.
            </h3>
          </div>
          
          <div className="space-y-6 text-brand-subtext text-base sm:text-lg leading-relaxed">
            <p>
              I am a B.Tech AI & Data Science student at Sri Eshwar College of Engineering with a passion for Machine Learning, Agentic AI, Data Analytics, and Generative AI applications.
            </p>
            <p>
              I enjoy building impactful software solutions and continuously improving my problem-solving skills through hands-on programming challenges and real-world project deployments.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="glass-card rounded-2xl p-5 border border-brand-purple/10 bg-brand-card/20 hover:scale-[1.02] transition-all duration-300">
              <div className="text-brand-highlight text-3xl font-extrabold font-display">8.06*</div>
              <div className="text-xs text-brand-subtext/70 mt-1 uppercase font-mono tracking-wider">Current B.Tech CGPA</div>
            </div>
            <div className="glass-card rounded-2xl p-5 border border-brand-purple/10 bg-brand-card/20 hover:scale-[1.02] transition-all duration-300">
              <div className="text-brand-highlight text-3xl font-extrabold font-display">96%</div>
              <div className="text-xs text-brand-subtext/70 mt-1 uppercase font-mono tracking-wider">HSC Examination Score</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Educational Journey Timeline */}
        <motion.div variants={itemVariants} className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Education Timeline
            </h3>
          </div>

          <div className="relative border-l border-brand-purple/15 ml-3 pl-6 sm:pl-8 space-y-12 py-2">
            {education.map((item, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline Icon */}
                <div className="absolute -left-[45px] sm:-left-[53px] top-1 w-9 h-9 rounded-full bg-[#0F0F1A] border-2 border-brand-purple flex items-center justify-center text-brand-highlight group-hover:bg-brand-purple group-hover:text-white transition-all duration-300 shadow-md shadow-brand-purple/20">
                  <GraduationCap size={16} />
                </div>

                {/* Timeline Content */}
                <div className="glass-card rounded-2xl p-6 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/35 transition-all duration-300 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-brand-highlight transition-colors duration-300">
                        {item.institution}
                      </h4>
                      <p className="text-sm text-brand-subtext font-medium mt-0.5">
                        {item.degree}
                      </p>
                    </div>
                    
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-purple/10 text-brand-highlight text-xs font-semibold font-mono border border-brand-purple/20">
                        <Calendar size={12} />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-highlight/10 text-brand-highlight text-xs font-semibold font-mono border border-brand-highlight/20 mt-1">
                        <Award size={12} />
                        {item.score}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-brand-subtext/90 leading-relaxed border-t border-brand-purple/5 pt-3">
                    {item.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
