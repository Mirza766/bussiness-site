import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, ShieldCheck, Heart, Coffee } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Successful Projects", value: "250+", icon: <Target className="w-6 h-6" /> },
    { label: "Happy Clients", value: "120+", icon: <Users className="w-6 h-6" /> },
    { label: "Design Awards", value: "15+", icon: <Award className="w-6 h-6" /> },
    { label: "Years Experience", value: "8+", icon: <ShieldCheck className="w-6 h-6" /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            We Are <span className="gradient-text">SpineEdge</span>
          </motion.h1>
          <p className="text-xl text-gray-400">
            A collective of designers, developers, and strategists dedicated to crafting digital excellence and driving innovation for forward-thinking brands.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card text-center group hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mx-auto mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-gray-500 text-sm uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-4xl font-display font-bold mb-8">Our Journey & <span className="text-primary">Philosophy</span></h2>
            <div className="space-y-6 text-gray-400 text-lg">
              <p>
                Founded in 2018, SpineEdge began with a simple mission: to bridge the gap between complex technology and intuitive user experiences. We believed that digital products should not only be powerful but also beautiful and easy to use.
              </p>
              <p>
                Today, we have grown into a multi-disciplinary team working with startups and Fortune 500 companies alike. Our approach is rooted in deep research, bold design, and engineering excellence.
              </p>
              <div className="flex gap-8 pt-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Heart size={20} />
                  </div>
                  <span className="text-sm font-bold text-white uppercase tracking-wider">Passionate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Coffee size={20} />
                  </div>
                  <span className="text-sm font-bold text-white uppercase tracking-wider">Dedicated</span>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden glass border-white/10 relative z-10">
               <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" 
                  alt="SpineEdge Office" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
               />
               <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-0" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
