import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldAlert } from "lucide-react";

const certificates = [
  {
    title: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    date: "2025",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-5143114d-3100-4b6e-85dc-888cf823cc35.pdf",
    badge: "Algorithms"
  },
  {
    title: "Data Analysis Using Python",
    issuer: "Coursera",
    date: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/NII2CUNJMTO8",
    badge: "Data Analysis"
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "Coursera",
    date: "2025",
    link: "https://www.coursera.org/account/accomplishments/verify/RJP8GFNLCQ0A?utm_source%3Dandroid%26utm_medium%3Dcertificate%26utm_content%3Dcert_image%26utm_campaign%3Dsharing_cta%26utm_product%3Dcourse",
    badge: "AI & Python"
  },
  {
    title: "SQL Intermediate",
    issuer: "HackerRank",
    date: "2025",
    link: "https://www.hackerrank.com/certificates/8ab174d55926",
    badge: "Databases"
  },
  {
    title: "Design Thinking – A Primer",
    issuer: "NPTEL",
    date: "2026",
    link: "https://drive.google.com/file/d/1SqIJkel8YtGIijTqgEeeB-tFw_mBQFcv/view",
    badge: "Design Thinking"
  }
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center space-y-4 mb-16">
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Certifications & Badges
        </h3>
        <p className="text-brand-subtext max-w-2xl mx-auto text-base sm:text-lg">
          Specialized professional courses and assessments completed to enhance my theoretical understanding and practical engineering expertise.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {certificates.map((cert, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="glass-card rounded-2xl p-6 border border-brand-purple/10 bg-brand-card/25 hover:border-brand-purple/30 hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Card Top Icon & Label */}
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-highlight">
                  <Award size={20} />
                </div>
                <span className="text-[10px] font-semibold font-mono tracking-wider uppercase bg-brand-purple/10 text-brand-highlight px-2.5 py-1 rounded border border-brand-purple/20">
                  {cert.badge}
                </span>
              </div>

              {/* Title & Issuer details */}
              <h4 className="text-base font-bold text-white mb-2 leading-snug line-clamp-2">
                {cert.title}
              </h4>
              
              <div className="flex justify-between items-center text-xs text-brand-subtext/75 font-semibold font-mono mt-4">
                <span>ISSUER: {cert.issuer.toUpperCase()}</span>
                <span>YEAR: {cert.date}</span>
              </div>
            </div>

            {/* Verification Link */}
            <div className="border-t border-brand-purple/5 mt-5 pt-4">
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-subtext hover:text-white transition-colors"
              >
                VERIFY_CREDENTIAL
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
