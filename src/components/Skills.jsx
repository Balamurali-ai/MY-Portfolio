import { motion } from "framer-motion";
import { Code, Brain, Database, Server, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code className="text-brand-highlight" size={20} />,
    skills: [
      { name: "C", level: 80 },
      { name: "C++", level: 85 },
      { name: "Python", level: 90 },
      { name: "Java", level: 75 },
      { name: "SQL", level: 85 }
    ]
  },
  {
    title: "Machine Learning / AI",
    icon: <Brain className="text-brand-highlight" size={20} />,
    skills: [
      { name: "Pandas & NumPy", level: 90 },
      { name: "Matplotlib & Seaborn", level: 85 },
      { name: "Scikit-learn", level: 85 },
      { name: "TensorFlow & Keras", level: 75 }
    ]
  },
  {
    title: "Backend Development",
    icon: <Server className="text-brand-highlight" size={20} />,
    skills: [
      { name: "Python (FastAPI/Flask)", level: 90 },
      { name: "Express.js", level: 80 },
      { name: "Node.js", level: 75 },
      { name: "Spring Boot", level: 65 }
    ]
  },
  {
    title: "Databases",
    icon: <Database className="text-brand-highlight" size={20} />,
    skills: [
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "Supabase", level: 80 },
      { name: "MongoDB", level: 75 }
    ]
  },
  {
    title: "Tools & Cloud Platforms",
    icon: <Wrench className="text-brand-highlight" size={20} />,
    skills: [
      { name: "VS Code & Jupyter", level: 95 },
      { name: "GitHub / Version Control", level: 90 },
      { name: "Power BI & Tableau", level: 75 },
      { name: "Docker", level: 70 },
      { name: "AWS Services", level: 65 }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Skills & Tech Stack
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          A collection of tools, libraries, and frameworks that I use to build scalable, intelligent software and analyze complex datasets.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className={`glass-card rounded-2xl p-6 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/30 transition-all duration-300 ${
              idx === 3 ? "lg:col-span-1" : idx === 4 ? "lg:col-span-2 md:col-span-2" : ""
            }`}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6 border-b border-brand-purple/5 pb-3">
              <div className="p-2 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center">
                {category.icon}
              </div>
              <h4 className="text-lg font-bold text-white font-display">
                {category.title}
              </h4>
            </div>

            {/* Skills Progress Grid */}
            <div className={`grid gap-5 ${idx === 4 ? "grid-cols-1 md:grid-cols-2 gap-x-8" : "grid-cols-1"}`}>
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2 group">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-brand-subtext group-hover:text-white transition-colors duration-200">
                      {skill.name}
                    </span>
                    <span className="font-mono text-brand-highlight text-xs font-semibold">
                      {skill.level}%
                    </span>
                  </div>
                  
                  {/* Progress Track */}
                  <div className="h-1.5 w-full bg-[#121220] rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-highlight shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
