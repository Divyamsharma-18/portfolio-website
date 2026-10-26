import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CustomCursor from './components/CustomCursor';
import AnimatedName from './components/AnimatedName';
import { Canvas } from '@react-three/fiber';
import DeveloperModel from './components/DeveloperModel';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import BlogsSection from './components/BlogsSection';
// import ContactSection from './components/ContactSection';
import { ContactSection,SurpriseSection } from './components/ContactSection';
import Footer from './components/Footer';
import {  projects } from './components/data';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stars, setStars] = useState<{ id: number; top: string; left: string }[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = Array.from({ length: 100 }, (_, i) => ({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`
      }));
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="min-h-screen bg-[#030508] bg-gradient-to-b from-[#030508] via-[#050816] to-[#0A0723] relative overflow-hidden">
      <CustomCursor />
      {stars.map((star) => (
        <div key={star.id} className="star" style={{ top: star.top, left: star.left }} />
      ))}
      <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection projects={projects} />
      <BlogsSection />
      <ContactSection />
      <SurpriseSection />
      <Footer />
    </div>
  );
}

export default App;
