import React from "react";
import { motion } from "framer-motion";
import {
  FaReact, FaNodeJs, FaPython, FaRobot, FaGithub
} from "react-icons/fa";
import {
  SiTypescript, SiNextdotjs, SiMongodb, SiExpress, SiJavascript, SiFigma,
  SiFirebase, SiThreedotjs, SiChakraui, SiFramer, SiTailwindcss, SiBootstrap,
  SiWordpress, SiGithubactions, SiDocker, SiNginx, SiNestjs, SiPostgresql
} from "react-icons/si";
import { FaTerminal } from "react-icons/fa";

const SkillsSection: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const skills = [
    { full: "React.js", short: "React.js", icon: <FaReact /> },
    { full: "TypeScript", short: "TypeScript", icon: <SiTypescript /> },
    { full: "Next.js", short: "Next.js", icon: <SiNextdotjs /> },
    { full: "MongoDB", short: "MongoDB", icon: <SiMongodb /> },
    { full: "Express.js", short: "Express.js", icon: <SiExpress /> },
    { full: "Node.js", short: "Node.js", icon: <FaNodeJs /> },
    { full: "JavaScript", short: "JavaScript", icon: <SiJavascript /> },
    { full: "FIGMA", short: "FIGMA", icon: <SiFigma /> },
    { full: "Python", short: "Python", icon: <FaPython /> },
    { full: "Firebase", short: "Firebase", icon: <SiFirebase /> },
    { full: "Git/GitHub", short: "Git/GitHub", icon: <FaGithub /> },
    { full: "Three.js", short: "Three.js", icon: <SiThreedotjs /> },
    { full: "Chakra UI", short: "Chakra", icon: <SiChakraui /> },
    { full: "Framer Motion", short: "Framer", icon: <SiFramer /> },
    { full: "Tailwind", short: "Tailwind", icon: <SiTailwindcss /> },
    { full: "Bootstrap", short: "Bootstrap", icon: <SiBootstrap /> },
    { full: "WordPress", short: "WordPress", icon: <SiWordpress /> },
    { full: "AI/ML Integration", short: "AI/ML", icon: <FaRobot /> },
    { full: "CI/CD", short: "CI/CD", icon: <SiGithubactions /> },
    { full: "Docker", short: "Docker", icon: <SiDocker /> },
    { full: "Bash", short: "Bash", icon: <FaTerminal /> },
    { full: "Nginx", short: "Nginx", icon: <SiNginx /> },
    { full: "NestJS", short: "NestJS", icon: <SiNestjs /> },
    { full: "SQL / PostgreSQL", short: "SQL", icon: <SiPostgresql /> },
  ];

  return (
    <section id="skills" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold gradient-text text-center mb-12">
          Skills
        </h2>
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.full}
              className="floating-nav rounded-lg p-5 pb-4 text-center skill-card transition-all duration-300 border-2 border-transparent"
              variants={fadeInUp}
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                borderColor: "rgba(105,106,239,1)",
                boxShadow:
                  "0px 0px 15px rgba(105,106,239,0.8), 0px 0px 30px rgba(105,106,239,0.6)",
                transition: { duration: 0.3, ease: "easeInOut" },
              }}
            >
              <div className="flex items-center justify-center text-white text-2xl mb-2">
                <div className="mr-2">{skill.icon}</div>

                {/* Small screen */}
                <p className="text-base font-medium sm:hidden">
                  {skill.short}
                </p>

                {/* Medium & up */}
                <p className="hidden sm:block text-base sm:text-lg font-medium">
                  {skill.full}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default SkillsSection;