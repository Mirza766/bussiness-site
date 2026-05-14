import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Code2, Rocket, Search, Smartphone, Globe, X, CheckCircle2, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Layout size={24} />,
    title: 'UI/UX Design',
    desc: 'Creating intuitive, user-centric interfaces that provide seamless digital experiences.',
    longDesc: 'Our design process puts your users first. We combine aesthetic excellence with functional precision to create interfaces that don\'t just look beautiful but drive meaningful engagement and conversion.',
    features: ['User Research & Persona Mapping', 'High-Fidelity Prototyping', 'Visual Design Systems', 'Usability Testing & Iteration'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: <Code2 size={24} />,
    title: 'Web Development',
    desc: 'High-performance websites built with modern frameworks for scale and speed.',
    longDesc: 'We build robust, scalable web applications using the latest technologies. Our development team focuses on clean code, optimal performance, and responsive design across all devices.',
    features: ['Custom React Applications', 'E-commerce Solutions', 'Performance Optimization', 'API Integration & CMS Development'],
    color: 'from-teal-500 to-emerald-500'
  },
  {
    icon: <Smartphone size={24} />,
    title: 'App Development',
    desc: 'Native and cross-platform mobile applications that users love to engage with.',
    longDesc: 'Expand your reach with high-quality mobile applications. We specialize in building fast, reliable, and feature-rich apps for both iOS and Android platforms.',
    features: ['iOS & Android Native Dev', 'Cross-Platform (React Native)', 'Mobile UI Architecture', 'App Store Optimization'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: <Search size={24} />,
    title: 'SEO Strategy',
    desc: 'Data-driven approaches to boost your visibility and search engine rankings.',
    longDesc: 'Dominate the search results with our comprehensive SEO strategies. We go beyond keywords to improve your site architecture, content quality, and authority.',
    features: ['Technical SEO Audits', 'Keyword Research & Mapping', 'On-Page Content Strategy', 'Link Building & Authority'],
    color: 'from-orange-500 to-amber-500'
  },
  {
    icon: <Globe size={24} />,
    title: 'Digital Marketing',
    desc: 'Comprehensive marketing strategies to grow your brand and reach new audiences.',
    longDesc: 'Tell your brand story to the right people. Our marketing experts use data-driven insights to create campaigns that resonate and deliver measurable ROI.',
    features: ['Social Media Management', 'Pay-Per-Click Advertising', 'Email Marketing Automation', 'Brand Positioning & Strategy'],
    color: 'from-indigo-500 to-blue-500'
  },
  {
    icon: <Rocket size={24} />,
    title: 'Cloud Solutions',
    desc: 'Scalable cloud infrastructure to power your business growth and security.',
    longDesc: 'Modernize your infrastructure with secure and scalable cloud solutions. We help you migrate, manage, and optimize your cloud presence for maximum efficiency.',
    features: ['Cloud Migration Strategy', 'Infrastructure as Code', 'Serverless Architecture', '24/7 Security Monitoring'],
    color: 'from-primary to-secondary'
  },
  {
    icon: <Bot size={24} />,
    title: 'AI Automation & DevOps',
    desc: 'Streamline operations with intelligent AI automation and robust DevOps pipelines.',
    longDesc: 'We integrate cutting-edge AI to automate repetitive tasks and optimize workflows. Our DevOps expertise ensures continuous integration, deployment, and resilient infrastructure tailored to your needs.',
    features: ['Workflow Automation', 'CI/CD Implementation', 'AI Integration', 'Infrastructure Optimization'],
    color: 'from-violet-500 to-fuchsia-500'
  }
];

const Services = () => {
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <section id="services" className="bg-surface/50 relative overflow-hidden py-24">
      <div className="section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">
              Our <span className="gradient-text">Premium Services</span>
            </h2>
            <p className="text-gray-400 text-lg">
              We provide end-to-end digital solutions tailored to your unique business needs and growth goals.
            </p>
          </div>
          <Link to="/services" className="btn-secondary h-fit">
            View All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelectedService(item)}
              className="glass-card group hover:glow-primary cursor-pointer border-white/5"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-black mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {item.desc}
              </p>
              <div className="flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-4 transition-all">
                Learn more <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-surface border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10"
            >
              <div className={`h-4 w-full bg-gradient-to-r ${selectedService.color}`} />
              
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all"
              >
                <X size={20} />
              </button>

              <div className="p-8 md:p-12">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedService.color} flex items-center justify-center text-black mb-8 shadow-xl`}>
                  {selectedService.icon}
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {selectedService.title}
                </h3>
                
                <p className="text-gray-400 text-lg leading-relaxed mb-10">
                  {selectedService.longDesc}
                </p>

                <div className="space-y-4 mb-10">
                  <h4 className="text-sm font-bold text-primary uppercase tracking-widest">Key Deliverables</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedService.features.map((feature: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-3 text-white/80">
                        <CheckCircle2 size={18} className="text-primary shrink-0" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link 
                    to="/contact" 
                    onClick={() => setSelectedService(null)}
                    className="btn-primary flex-1 justify-center"
                  >
                    Discuss Project
                  </Link>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="btn-secondary px-8"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ArrowRight = ({ size, className }: { size: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default Services;
