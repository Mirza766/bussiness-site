import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Palette, BarChart3, Globe2, Smartphone, Shield, Zap, X, CheckCircle2, ArrowRight, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const [selectedService, setSelectedService] = useState<any>(null);

  const allServices = [
    {
      title: "UI/UX Design",
      desc: "Creating intuitive and visually stunning interfaces that provide user-centric experiences across all digital touchpoints.",
      icon: <Palette className="w-8 h-8" />,
      features: ["User Research", "Wireframing", "Prototyping", "Visual Identity"],
      details: "Our UI/UX process is rooted in psychology and data. We don't just make things pretty; we make them functional. From deep-dive competitive analysis to interactive high-fidelity prototypes, we ensure every pixel serves a purpose.",
      capabilities: ["User Flow Mapping", "Design Systems", "Accessibility Audits", "Interaction Design"]
    },
    {
      title: "Web Development",
      desc: "Building high-performance, scalable, and secure web applications using the latest technologies and best practices.",
      icon: <Code2 className="w-8 h-8" />,
      features: ["React/Next.js", "E-commerce", "HMR Optimization", "API Integration"],
      details: "We specialize in modern, component-based architectures. Our focus is on speed, SEO, and scalability. Whether it's a complex SaaS platform or a high-converting landing page, we write clean, maintainable code.",
      capabilities: ["Full-stack Development", "Headless CMS", "Performance Tuning", "Third-party Integrations"]
    },
    {
      title: "Digital Marketing",
      desc: "Comprehensive digital strategies to grow your brand's presence and drive meaningful business results through data.",
      icon: <BarChart3 className="w-8 h-8" />,
      features: ["SEO Optimization", "PPC Campaigns", "Content Strategy", "Email Marketing"],
      details: "Data drives everything we do. We help you find your voice and your audience. Through a mix of organic SEO and precision-targeted paid media, we deliver ROI that you can actually track.",
      capabilities: ["Google Ads Management", "Search Engine Optimization", "Social Media Strategy", "Conversion Rate Optimization"]
    },
    {
      title: "App Solutions",
      desc: "Mobile-first development delivering seamless performance on iOS and Android with a focus on native-like feel.",
      icon: <Smartphone className="w-8 h-8" />,
      features: ["React Native", "Swift/Kotlin", "App Store SEO", "Push Notifications"],
      details: "Mobile users demand excellence. We build cross-platform apps that feel native. By using technologies like React Native and Flutter, we deliver high-quality apps to both stores in half the time.",
      capabilities: ["Mobile Strategy", "Cross-platform Dev", "App Maintenance", "User Onboarding Flows"]
    },
    {
      title: "Cloud Infrastructure",
      desc: "Robust and reliable cloud architectures designed for maximum uptime, security, and effortless scalability.",
      icon: <Globe2 className="w-8 h-8" />,
      features: ["AWS/Azure", "CI/CD Pipelines", "Docker/K8s", "Serverless Architecture"],
      details: "Sleep easy knowing your platform is secure. Our DevOps experts set up automated scaling and deployment pipelines that reduce downtime to zero and handle traffic spikes with ease.",
      capabilities: ["Cloud Migration", "DevOps Automation", "Infrastructure as Code", "Database Optimization"]
    },
    {
      title: "Cyber Security",
      desc: "End-to-end security audits and implementations to protect your digital assets and ensure total compliance.",
      icon: <Shield className="w-8 h-8" />,
      features: ["Penetration Testing", "Security Audits", "Data Encryption", "Compliance"],
      details: "Security is not an afterthought; it's our foundation. We protect your business from evolving digital threats through rigorous testing, encryption, and best-in-class compliance standards.",
      capabilities: ["Vulnerability Assessment", "SOC2 Compliance", "Encryption Standards", "Incident Response Planning"]
    },
    {
      title: "AI Automation & DevOps",
      desc: "Streamlining operations through intelligent AI-driven automation and establishing robust, scalable DevOps pipelines.",
      icon: <Bot className="w-8 h-8" />,
      features: ["Workflow Automation", "CI/CD Pipelines", "AI Integrations", "Infrastructure Optimization"],
      details: "We empower your business by automating repetitive tasks with AI and solidifying your software delivery lifecycle. Our DevOps approach ensures reliable deployments, continuous monitoring, and scalable infrastructure.",
      capabilities: ["Process Automation", "Continuous Delivery", "AI Model Deployment", "System Monitoring"]
    }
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
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            Our Expertise
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 italic">Specialized <span className="gradient-text">Solutions</span></h1>
          <p className="text-xl text-gray-400">
            Pushing the boundaries of what's possible through engineering excellence and creative innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {allServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedService(service)}
              className="glass-card group hover:bg-white/[0.08] transition-all duration-500 overflow-hidden cursor-pointer h-full flex flex-col"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-background transition-all duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed flex-grow">{service.desc}</p>
              
              <div className="space-y-3 mb-8">
                 {service.features.map(feat => (
                    <div key={feat} className="flex items-center gap-2 text-sm text-gray-300">
                       <Zap size={14} className="text-secondary" />
                       {feat}
                    </div>
                 ))}
              </div>

              <div className="flex items-center gap-2 text-primary font-bold text-sm tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">
                 View Details <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>

              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="glass-card bg-gradient-to-r from-primary/10 to-secondary/10 border-white/5 py-12 md:py-20 text-center relative overflow-hidden">
           <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Ready to Start Your Project?</h2>
              <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
                Join our roster of successful clients and let's build something remarkable together.
              </p>
              <div className="flex justify-center">
                <Link to="/booking" className="btn-primary">
                  Schedule a Consultation
                </Link>
              </div>
           </div>
           <div className="absolute -left-20 -top-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
           <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px]" />
        </div>
      </div>

      {/* Service Detail Modal */}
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
              className="relative w-full max-w-3xl bg-surface border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 p-8 md:p-12"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
                {selectedService.icon}
              </div>
              
              <h2 className="text-4xl font-display font-bold text-white mb-6">{selectedService.title}</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">{selectedService.details}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                 <div className="space-y-4">
                    <h4 className="text-white font-bold flex items-center gap-2">
                       <CheckCircle2 size={18} className="text-primary" /> Key Capabilities
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                       {selectedService.capabilities.map((cap: string) => (
                          <div key={cap} className="text-sm text-gray-500 flex items-center gap-2">
                             <div className="w-1 h-1 bg-secondary rounded-full" /> {cap}
                          </div>
                       ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    <h4 className="text-white font-bold flex items-center gap-2">
                       <Shield size={18} className="text-secondary" /> Our Approach
                    </h4>
                    <p className="text-sm text-gray-500">
                       We follow industry-standard agile methodologies to ensure transparent communication and rapid delivery cycles.
                    </p>
                 </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                 <Link 
                    to="/booking" 
                    className="btn-primary flex-1 justify-center"
                    onClick={() => setSelectedService(null)}
                 >
                    Inquire About {selectedService.title}
                 </Link>
                 <button 
                    onClick={() => setSelectedService(null)}
                    className="btn-secondary flex-1 justify-center"
                 >
                    Close
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Services;
