import React from "react";
import { motion } from "framer-motion";
import Portrait from '/images/Designer.jpeg';

const AboutSection: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const imageAnimate = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="about" className="py-20 relative flex flex-col items-center text-center">
      {/* About Me Heading - Centered */}
      <motion.h2
        className="text-3xl font-extrabold gradient-text sm:text-4xl mb-12 "
        initial="hidden"
        whileInView="visible"
        variants={fadeInUp}
        transition={{ duration: 0.8 }}
      >
        About Me
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center max-w-6xl mx-auto px-6 gap-12">
        {/* Left Side - Image */}
        <motion.div
          className="md:w-1/2 flex justify-center "
          initial="hidden"
          whileInView="visible"
          variants={imageAnimate}
          transition={{ duration: 0.8 }}
        >
          <img
            src={Portrait}
            alt="Divyam Sharma"
            className="rounded-lg  shadow-lg max-w-xs md:max-w-sm"
          />
        </motion.div>

        {/* Right Side - Text Content */}
        <motion.div
          className="md:w-1/2 text-lg leading-relaxed space-y-6 text-left"
          initial="hidden"
          whileInView="visible"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gray-300">
            Hey there! I'm <span className="text-red-400 font-semibold">Divyam Sharma</span> – a Software Engineer & Team Lead who loves turning <span className="italic">caffeine into clean code</span>! ☕💻 I specialize in the <span className="font-semibold">MERN stack, TypeScript, and Next.js</span>, crafting web apps that are as smooth as a perfectly written regex (yes, those exist! 😆).
          </p>
          

          <p className="text-gray-400">
            When I’m not debugging at 2 AM (we’ve all been there), I’m sharing my tech adventures on <span className="font-semibold text-blue-400">X</span>, talking about <span className="text-red-300">web development, open-source contributions, and career hacks</span>.
          </p>

          <p className="text-gray-300">
            But hey, coding isn’t my only superpower! I love building side projects that make life easier (or just more fun!) think <span className="text-green-300">AI-powered productivity tools</span> and <span className="text-purple-300">real-time collaboration apps</span>. If it can make people’s lives better, I’m all in!
          </p>

          <p className="text-gray-400">
            When I’m not glued to my screen, you’ll probably find me <span className="text-yellow-300">nerding out over the latest tech trends</span>, experimenting with <span className="text-pink-300">UX/UI ideas</span>, or plotting my next big project (world domination? Maybe. A cool new app? Definitely!).
          </p>

          <p className="text-gray-300 font-medium text-center">
            Let's connect, whether it’s about tech, open source, or just exchanging some real good programming jokes! 😄✨
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
