import React from 'react';
import { motion } from 'framer-motion';

const ExperienceSection: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const experience = {
    title: "Software Developer Engineer",
    company: "DevRhylme Foundation",
    period: "October 2024 - Present",
    description: "Led a team of developers in building scalable web applications using the MERN stack. Implemented microservices architecture and improved system performance by 40%.",
    achievements: [
      " Reduced bugs by 40% by implementing TypeScript for type-safe, maintainable, and robust codebases. ",
      "Developed real-time collaboration features using Socket.io.",
      "Optimized server-side rendering in Next.js, improving page load speeds by 25% for better UI.",
      "Implemented CI/CD pipeline reducing deployment time by 60%.",
      "Mentored junior developers and conducted code reviews."
    ]
  };

  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold gradient-text text-center mb-12">Experience</h2>
        <motion.div
          className="space-y-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="floating-nav rounded-lg p-6"
            variants={fadeInUp}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{experience.title}</h3>
                <p className="text-indigo-400">{experience.company}</p>
              </div>
              <p className="text-gray-400 mt-2 md:mt-0">{experience.period}</p>
            </div>
            <p className="text-gray-300 mb-4">{experience.description}</p>
            <ul className="list-disc list-inside space-y-2">
              {experience.achievements.map((achievement, i) => (
                <li key={i} className="text-gray-300">{achievement}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
