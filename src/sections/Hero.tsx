import { motion } from 'framer-motion';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Overlays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none opacity-30" />

      <div className="section-container relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 px-4 py-1.5 rounded-full glass border-white/20 text-xs font-semibold tracking-wider uppercase text-primary flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Innovating Digital Experiences
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-8xl font-display font-extrabold leading-[1.1] mb-8"
        >
          Transforming Ideas Into <br />
          <span className="gradient-text italic">Digital Masterpieces</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-gray-400 mb-12"
        >
          We are a full-service digital agency. We design and develop bespoke solutions for startups and global brands that want to lead their industry.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6"
        >
          <Link to="/services" className="btn-primary">
            Explore our service <ArrowRight size={20} />
          </Link>
          <button className="btn-secondary group">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
              <Play size={16} fill="white" />
            </div>
            Watch Showreel
          </button>
        </motion.div>

        {/* Feature Tags */}
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1, delay: 0.6 }}
           className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 border-y border-white/5 py-8 w-full"
        >
          {[
            "Proven track record",
            "Highly skilled experts",
            "Modern tech stack",
            "User-centric design"
          ].map((text, i) => (
            <div key={i} className="flex items-center gap-2 text-gray-500 text-sm font-medium">
              <CheckCircle2 size={16} className="text-secondary" />
              {text}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Hero Image Mockup Area */}
      {/* This would be where a visually stunning 3D asset or generated image sits */}
    </section>
  );
};

export default Hero;
