import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, Gamepad2 } from 'lucide-react';
import { SiPeerlist, SiProducthunt } from "react-icons/si";
import AnimatedName from './AnimatedName';
import { Canvas } from '@react-three/fiber';
import DeveloperModel from './DeveloperModel';

const HeroSection: React.FC = () => {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="home" className="pt-32 pb-20 relative">
      <div className="hero-gradient absolute inset-0"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            className="text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
              <AnimatedName name="Divyam Sharma" />
              <span className="block gradient-text mt-2">MERN Stack Developer</span>
            </h1>
            <p className="mt-3 text-base text-gray-300 sm:text-xl md:mt-5 md:text-xl md:max-w-3xl">
              Building robust web applications with Typescript, Next.js, MongoDB, Express.js, React, and Node.js
            </p>
            <motion.div
              className="mt-5 flex space-x-6"
              variants={staggerContainer}
              initial="hidden"
              animate="visible">
              <motion.a
                href="https://github.com/Divyamsharma-18"
                target='_blank'
                className="text-gray-300 hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <Github size={24} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/divyam-sharma-6ba700249/"
                target='_blank'
                className="text-gray-300 hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                href="https://x.com/Heydivyamsharma"
                target='_blank'
                className="text-gray-300 hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Twitter size={24} />
              </motion.a>
              <motion.a
                href="mailto:divyamsharmaworks@gmail.com"
                className="text-gray-300 hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <Mail size={24} />
              </motion.a>
              {/* <motion.a
                href="https://peerlist.io/divyamsharma"
                target="_blank"
                className="text-gray-300 hover:text-white transition-colors social-icon mt-0.5"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <svg
                  width="20"
                  height="21"
                  viewBox="0 0 90 120"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg">
                  <path d="M28 10v100h14V70h30c15.5 0 28-12.5 28-28S87.5 10 72 10H28zm44 45H42V30h30c7 0 13 5 13 12s-6 13-13 13z" />
                </svg>
              </motion.a> */}
              <motion.a
                href="https://peerlist.io/divyamsharma"
                target="_blank"
                className="text-gray-300 hover:text-white transition-colors social-icon mt-0.5"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <SiPeerlist size={21} />
              </motion.a>
              <motion.a
                href="https://www.producthunt.com/@heydivyamsharma"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Product Hunt"
                className="text-gray-300 hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <SiProducthunt size={24} />
              </motion.a>
              <motion.a
                href="https://divyam-sharma.itch.io/"
                target='_blank'
                className="text-gray-300 -mt-[1px] hover:text-white transition-colors social-icon"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}>
                <Gamepad2 size={28} />
              </motion.a>
            </motion.div>
          </motion.div>
          <div className="hidden lg:block h-[400px] relative">
            <Canvas>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 5]} intensity={1} />
              <DeveloperModel />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;