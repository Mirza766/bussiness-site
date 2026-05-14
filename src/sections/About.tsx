import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="bg-background py-24 md:py-32 overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full" />
            <div className="relative aspect-square rounded-3xl overflow-hidden glass border-white/10 p-2">
               <img 
                 src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                 alt="Team working" 
                 className="w-full h-full object-cover rounded-2xl"
               />
               <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl">
                 <p className="text-white font-bold text-lg mb-1">10+ Years Experience</p>
                 <p className="text-gray-400 text-sm">Turning complex problems into elegant solutions since 2014.</p>
               </div>
            </div>
          </motion.div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              We help ambitious companies <br />
              <span className="text-primary italic">scale at speed.</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              At SpineEdge, we don't just build websites; we build growth engines. Our team of designers, developers, and strategists work in unison to deliver digital products that outperform the competition.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: <Target className="text-primary" />, title: 'Goal Oriented', desc: 'Every pixel and line of code serves a business objective.' },
                { icon: <Zap className="text-secondary" />, title: 'High Performance', desc: 'Blazing fast applications optimized for conversion.' },
                { icon: <Users className="text-blue-400" />, title: 'Collaborative', desc: 'We act as an extension of your internal team.' },
                { icon: <Shield className="text-purple-400" />, title: 'Reliable', desc: 'Secure, scalable solutions that you can depend on.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
