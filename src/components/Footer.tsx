import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className=''>
      <div className="max-w-7xl mx-auto pt-10 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            className="text-base text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            © {currentYear} <span className='text-pink-300 font-semibold'>Divyam Sharma</span>. All rights reserved. 
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;