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

  const experiences = [
    {
      title: "Associate Software Developer",
      company: "Sagenext Infotech",
      period: "September 2025 - November 2025",
      description:
        "Worked on internal and client-facing systems for fintech and cloud service products, focusing on CRM development, website maintenance, and performance improvements.",
      achievements: [
        "Built and enhanced a CRM system used by tax software and fintech clients.",
        "Resolved a long-standing critical bug that was remain unresolved for over 2 years within a single day.",
        "Managed and regularly updated the Cloud Hosting Service Provider website.",
        "Handled SEO optimization and ongoing website performance maintenance.",
        "Improved site visibility and stability through regular monitoring and fixes.",
        "Handled deployments, monitoring, and updates using cloud and DevOps practices."
      ]
    },
    {
      title: "Software Developer",
      company: "DevRhylme Foundation",
      period: "September 2024 - August 2025",
      description:
        "Led a team of developers in building scalable web applications using the MERN stack. Implemented microservices architecture and improved system performance by 40%.",
      achievements: [
        "Reduced bugs by 40% by implementing TypeScript for type-safe, maintainable, and robust codebases.",
        "Developed real-time collaboration features using Socket.io.",
        "Optimized server-side rendering in Next.js, improving page load speeds by 25% for better UI.",
        "Implemented CI/CD pipeline reducing deployment time by 60%.",
        "Mentored junior developers and conducted code reviews."
      ]
    },
    {
      title: "Software Developer Intern",
      company: "BuildSpace",
      period: "June 2024 - August 2024",
      description:
        "Built and maintained full-stack features in a collaborative agile environment, primarily focusing on frontend excellence and backend integration using the MERN stack.",
      achievements: [
        "Built and maintained full-stack features using the MERN stack with a focus on React and TypeScript.",
        "Built responsive, component-based UIs using Next.js and modern frontend practices.",
        "Created reusable APIs with Node.js and Express, integrating MongoDB for persistence.",
        "Collaborated via Git, resolved bugs, and participated in regular code reviews.",
        "Improved dev workflow by documenting shared components and API usage."
      ]
    }
  ];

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
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="floating-nav rounded-lg p-6"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                  <p className="text-indigo-400">{exp.company}</p>
                </div>
                <p className="text-gray-400 mt-2 md:mt-0">{exp.period}</p>
              </div>
              <p className="text-gray-300 mb-4">{exp.description}</p>
              <ul className="list-disc list-inside space-y-2">
                {exp.achievements.map((achievement, i) => (
                  <li key={i} className="text-gray-300">{achievement}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
