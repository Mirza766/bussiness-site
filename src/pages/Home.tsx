import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import Services from '../sections/Services';
import Projects from '../sections/Projects';
import Clients from '../sections/Clients';
import Pricing from '../sections/Pricing';
import About from '../sections/About';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Services />
      <div className="bg-surface/30">
        <Projects />
      </div>
      <About />
      <Pricing />
      <Clients />
      <Contact />
    </motion.div>
  );
};

export default Home;
