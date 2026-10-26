import React from 'react';
import { motion } from 'framer-motion';

const BlogsSection: React.FC = () => {
  return (
    <section id="blogs" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold gradient-text text-center mb-12">Blogs</h2>
        <motion.div
          className="floating-nav rounded-lg p-10 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-xl font-semibold text-white">Coming soon</p>
          <p className="mt-2 text-gray-300">I’m working on some articles. Check back soon!</p>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogsSection;
