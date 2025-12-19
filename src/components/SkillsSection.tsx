import React from "react";
import { motion } from "framer-motion";
import { 
  FaReact, FaNodeJs, FaPython, FaRobot, FaGithub
} from "react-icons/fa"; 
import { 
  SiTypescript, SiNextdotjs, SiMongodb, SiExpress, SiJavascript, SiFigma, 
  SiFirebase, SiThreedotjs, SiChakraui, SiFramer, SiTailwindcss, SiBootstrap, 
  SiWordpress, SiGithubactions, SiDocker
} from "react-icons/si";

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

  const skillIcons: { [key: string]: React.ReactNode } = {
    "React.js": <FaReact />,
    "TypeScript": <SiTypescript />,
    "Next.js": <SiNextdotjs />,
    "MongoDB": <SiMongodb />,
    "Express.js": <SiExpress />,
    "Node.js": <FaNodeJs />,
    "JavaScript": <SiJavascript />,
    "FIGMA": <SiFigma />,
    "Python": <FaPython />,
    "Firebase": <SiFirebase />,
    "Git/GitHub": <FaGithub />,
    "Three.js": <SiThreedotjs />,
    "Chakra UI": <SiChakraui />,
    "Framer Motion": <SiFramer />,
    "Tailwind": <SiTailwindcss />,
    "Bootstrap": <SiBootstrap />,
    "WordPress": <SiWordpress />,
    "AI/ML Integration": <FaRobot />,
    "CI/CD": <SiGithubactions />,
    "Docker": <SiDocker />
  };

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
          {Object.keys(skillIcons).map((skill) => (
            <motion.div
              key={skill}
              className="floating-nav rounded-lg p-5 pb-4 text-center skill-card transition-all duration-300 border-2 border-transparent"
              variants={fadeInUp}
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                borderColor: "rgba(105,106,239,1)", // Custom color
                boxShadow:
                  "0px 0px 15px rgba(105,106,239,0.8), 0px 0px 30px rgba(105,106,239,0.6)", // Soft glow effect
                transition: { duration: 0.3, ease: "easeInOut" },
              }}
            >
              <div className="flex items-center justify-center text-white text-2xl sm:text-2xl mb-2">
                <div className="mr-2">{skillIcons[skill]}</div>
                <p className="text-base sm:text-lg font-medium">{skill}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
