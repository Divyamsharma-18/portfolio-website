import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X as CloseIcon } from 'lucide-react';

interface NavbarProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <nav className="fixed w-full z-50 top-4">
      <div className="max-w-3xl mx-auto px-4">
        <div className="floating-nav rounded-full py-3 px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <motion.span
                className="text-3xl font-bold gradient-text"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                DS
              </motion.span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-md text-white hover:text-indigo-300 transition-colors">Home</a>
              <a href="#about" className="text-md text-white hover:text-indigo-300 transition-colors">About</a>
              <a href="#experience" className="text-md text-white hover:text-indigo-300 transition-colors">Experience</a>
              <a href="#skills" className="text-md text-white hover:text-indigo-300 transition-colors">Skills</a>
              <a href="#projects" className="text-md text-white hover:text-indigo-300 transition-colors">Projects</a>
              <a href="#blogs" className="text-md text-white hover:text-indigo-300 transition-colors">Blogs</a>
              <a href="#contact" className="text-md text-white hover:text-indigo-300 transition-colors">Contact</a>
            </div>
            <div className="md:hidden flex items-center">
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-indigo-300"
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? <CloseIcon size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <motion.div
          className="md:hidden mt-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="floating-nav mx-auto max-w-[90%] rounded-2xl p-5 space-y-3">
            <a href="#home" className="block text-lg text-white hover:text-indigo-300 transition-colors">Home</a>
            <a href="#about" className="block text-lg text-white hover:text-indigo-300 transition-colors">About</a>
            <a href="#experience" className="block text-lg text-white hover:text-indigo-300 transition-colors">Experience</a>
            <a href="#skills" className="block text-lg text-white hover:text-indigo-300 transition-colors">Skills</a>
            <a href="#projects" className="block text-lg text-white hover:text-indigo-300 transition-colors">Projects</a>
            <a href="#blogs" className="block text-lg text-white hover:text-indigo-300 transition-colors">Blogs</a>
            <a href="#contact" className="block text-lg  text-white hover:text-indigo-300 transition-colors">Contact</a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
