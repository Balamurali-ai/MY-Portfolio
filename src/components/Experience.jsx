import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, ExternalLink } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern (In-House)",
    company: "AlgoTutor Academy",
    period: "2025",
    description: "Collaborated on designing and developing robust web-based educational products and interactive management interfaces.",
    highlights: [
      "Developed full-stack web applications using React.js, Node.js, and relational databases.",
      "Engineered comprehensive administrative dashboards for data visualization and trend analysis.",
      "Implemented security models, including JSON Web Token (JWT) authorization and Role-Based Access Control (RBAC).",
      "Designed and deployed fully fluid, responsive UI systems compatible with all screen dimensions."
    ]
  }
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Work Experience
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          My professional background, demonstrating team synergy, project execution, and practical skill application in engineering pipelines.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="max-w-3xl mx-auto relative border-l border-brand-purple/15 ml-3 pl-8 space-y-12 py-2"
      >
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="relative group"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[53px] top-1 w-10 h-10 rounded-full bg-[#0F0F1A] border-2 border-brand-purple flex items-center justify-center text-brand-highlight group-hover:bg-brand-purple group-hover:text-white transition-all duration-300 shadow-md shadow-brand-purple/20">
              <Briefcase size={16} />
            </div>

            {/* Content Card */}
            <div className="glass-card rounded-2xl p-6 md:p-8 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/35 transition-all duration-300 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-brand-purple/5 pb-4">
                <div>
                  <h4 className="text-xl font-bold text-white group-hover:text-brand-highlight transition-colors duration-300">
                    {exp.role}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-brand-subtext font-semibold mt-1">
                    <span>{exp.company}</span>
                    <span className="text-brand-purple/30">|</span>
                    <a
                      href="https://drive.google.com/file/d/1IkC6mOXmESKozioYbKcJYeQkE9omHrun/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-bold text-brand-highlight hover:text-white transition-colors"
                    >
                      Verify Completion
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
                <span className="self-start sm:self-center px-4 py-1.5 rounded-full bg-brand-purple/10 text-brand-highlight text-xs font-bold font-mono border border-brand-purple/20">
                  {exp.period}
                </span>
              </div>

              <p className="text-brand-subtext text-sm leading-relaxed">
                {exp.description}
              </p>

              {/* Highlights Checklist */}
              <ul className="space-y-3 pt-2">
                {exp.highlights.map((highlight, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-3 text-sm text-brand-subtext/90">
                    <CheckCircle2 size={16} className="text-brand-highlight mt-0.5 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
