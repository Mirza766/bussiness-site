import { useEffect, useState, useRef } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';

const Counter = ({ value, duration = 2 }: { value: string, duration?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Extract number and suffix (e.g., "200" and "+", or "4.9" and "/5")
  const numericMatch = value.match(/[\d.]+/);
  const numericValue = numericMatch ? parseFloat(numericMatch[0]) : 0;
  const suffix = numericMatch ? value.replace(numericMatch[0], '') : value;
  
  const springValue = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });

  const displayValue = useTransform(springValue, (current) => {
    if (value.includes('.')) {
      return current.toFixed(1) + suffix;
    }
    return Math.floor(current).toString() + suffix;
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(numericValue);
    }
  }, [isInView, numericValue, springValue]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const testimonials = [
  {
    name: 'Cameron Williamson',
    role: 'Founder, Harvel',
    text: 'Thank you SpineEdge. The fastest & most trusted agency ever. I worked with I will highly recommend to my friends and family.',
    avatar: 'https://i.pravatar.cc/150?u=cam'
  },
  {
    name: 'Wade Warren',
    role: 'Founder, Zoto',
    text: 'SpineEdge exceeded my expectations! Not only did they provide a incredibly fast service, they also made the website look amazing.',
    avatar: 'https://i.pravatar.cc/150?u=wade'
  },
  {
    name: 'Jenny Wilson',
    role: 'Founder, Netvert',
    text: 'Just had the most amazing experience with SpineEdge. They are the fastest and most reliable agency out there. Huge shoutout to the team!',
    avatar: 'https://i.pravatar.cc/150?u=jen'
  },
  {
    name: 'Robert Fox',
    role: 'Founder, Retext',
    text: 'Finding the right agency was a nightmare. But then I found SpineEdge. They were incredible at helping us with our growth strategy.',
    avatar: 'https://i.pravatar.cc/150?u=rob'
  }
];

const Clients = () => {
  return (
    <section id="testimonials" className="bg-surface py-24 md:py-32">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 italic">Our Awesome <span className="gradient-text">Clients</span></h2>
            <p className="text-gray-400">Trusted by startups and businesses worldwide.</p>
          </div>
          <div className="flex gap-4">
             <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/50 cursor-pointer hover:text-white transition-colors">←</div>
             <div className="w-12 h-12 rounded-full glass border-primary/50 flex items-center justify-center text-primary cursor-pointer hover:border-primary transition-colors">→</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className={i < 4 ? 'fill-primary text-primary' : 'fill-white/10 text-white/10'} />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-8 italic">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/10" />
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-20">
          {[
            { value: '60+', label: 'Unique projects completed' },
            { value: '300+', label: 'Satisfied clients across 20 countries' },
            { value: '280+', label: 'Million funds raised by our clients' },
            { value: '4.9/5', label: 'Average rating on review platforms' }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-2 italic">
                <Counter value={stat.value} />
              </h3>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
