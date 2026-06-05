import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Cpu, BarChart2, Globe, Film } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projectList = [
  {
    id: 1,
    title: "Semiconductor Wafer Defect Detection",
    category: "AI & ML",
    icon: <Cpu className="text-brand-highlight" size={24} />,
    technologies: ["Python", "Deep Learning", "TensorFlow/Keras", "NumPy", "Pandas", "OpenCV"],
    description: "Developed a Deep Learning-based Semiconductor Wafer Defect Detection system to identify defective wafers through image analysis. Built and trained deep learning models for automated wafer classification, performing data preprocessing, model training, and evaluation. The system improves defect identification efficiency by enabling intelligent quality inspection for semiconductor manufacturing.",
    github: "https://github.com/Balamurali-ai/IESA-DEEPTECH-AI",
    demo: null
  },
  {
    id: 2,
    title: "Movie Recommendation System",
    category: "AI & ML",
    icon: <Film className="text-brand-highlight" size={24} />,
    technologies: ["Python", "Streamlit", "Pandas", "NumPy", "Scikit-learn", "TMDb API"],
    description: "Developed a movie recommendation system using Collaborative Filtering with SVD to generate personalized movie suggestions based on user preferences. Built an interactive Streamlit web interface with dynamic movie recommendations, poster fetching through TMDb API integration, and responsive movie card visualization. Implemented data preprocessing, caching mechanisms, and matrix factorization techniques to improve recommendation efficiency and user experience.",
    github: "https://github.com/Balamurali-ai/MovieRecommendationSystem",
    demo: "https://movie-recommendation-svd.streamlit.app"
  },
  {
    id: 3,
    title: "Smart College Complaint Tracking Portal",
    category: "Web Development",
    icon: <Globe className="text-brand-highlight" size={24} />,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Axios", "Recharts"],
    description: "Full-stack MERN complaint management platform to streamline college grievance handling. Implemented role-based access control, ticket lifecycle tracking, and admin overview dashboards. Integrated AI-assisted prioritization using sentiment analysis to auto-detect urgency levels, deploying analytics trends with Vercel and Render.",
    github: "https://github.com/Balamurali-ai/Smart-Complaint-and-Issue-Tracking-Portal",
    demo: "https://smart-complaint-and-issue-tracking.vercel.app/"
  },
  {
    id: 4,
    title: "Stock Price Tracker & Comparator",
    category: "Data Analysis",
    icon: <BarChart2 className="text-brand-highlight" size={24} />,
    technologies: ["Python", "Pandas", "NumPy", "Streamlit", "Financial APIs", "Matplotlib", "API Integration"],
    description: "Real-time stock market analysis application tracking live indices and comparing multiple stocks. The platform enables financial trend monitoring, custom equity performance checks, and custom Matplotlib interactive price charts, optimizing API polling structures for clean, high-precision visual metrics.",
    github: "https://github.com/Balamurali-ai/stock-tracker",
    demo: "https://stock-comparator.streamlit.app"
  }
];

const categories = ["All", "AI & ML", "Web Development", "Data Analysis"];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All"
    ? projectList
    : projectList.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-12">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Featured Projects
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          A showcase of academic accomplishments and personal initiatives utilizing advanced analytics and full-stack frameworks.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === cat
                ? "bg-gradient-to-r from-brand-purple to-brand-highlight text-white shadow-md shadow-brand-purple/20 border border-transparent"
                : "border border-brand-purple/10 text-brand-subtext bg-brand-card/20 hover:text-white hover:border-brand-purple/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between border border-brand-purple/10 bg-brand-card/20 hover:scale-[1.01] transition-all duration-300 relative group overflow-hidden"
            >
              {/* Card Hover Ambient Shadow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/0 to-brand-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-2xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-highlight px-3 py-1 rounded-full bg-brand-highlight/10 border border-brand-highlight/20">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-brand-highlight transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-brand-subtext text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Technologies Badges & Links */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="text-[11px] font-medium font-mono text-brand-subtext/90 bg-[#121220] px-2.5 py-1 rounded border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-brand-purple/5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-semibold font-mono text-brand-subtext hover:text-white transition-colors"
                  >
                    <FaGithub size={16} />
                    SOURCE_CODE
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-semibold font-mono text-brand-highlight hover:text-white transition-colors"
                    >
                      <ExternalLink size={16} />
                      LIVE_DEMO
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
