import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, CheckCircle2, Globe, Clock, Users } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ['All', 'Web App', 'Mobile', 'UI/UX', 'Branding'];

  const projects = [
    { 
      title: "Quantum Banking", 
      category: "Web App", 
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200", 
      color: "#2dd4bf",
      description: "A next-generation financial platform built with high-frequency trading capabilities and zero-latency architecture.",
      stats: { timeline: "6 Months", team: "8 People", tech: "React, Node, AWS" }
    },
    { 
      title: "NeuroHealth App", 
      category: "Mobile", 
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=1200", 
      color: "#a3e635",
      description: "AI-powered wellness application that monitors neural patterns through wearable devices to optimize sleep and focus.",
      stats: { timeline: "4 Months", team: "5 People", tech: "React Native, TensorFlow" }
    },
    { 
      title: "Aetheria Branding", 
      category: "Branding", 
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200", 
      color: "#6366f1",
      description: "Visual identity overhaul for a spatial computing startup, focusing on minimalist cyberpunk aesthetics.",
      stats: { timeline: "3 Months", team: "3 People", tech: "Figma, Adobe CC" }
    },
    { 
      title: "Zenith Dashboard", 
      category: "UI/UX", 
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1200", 
      color: "#ec4899",
      description: "Advanced data visualization suite for enterprise logistics, simplifying complex supply chain metrics into actionable insights.",
      stats: { timeline: "5 Months", team: "6 People", tech: "Next.js, D3.js" }
    },
    { 
      title: "Nova Estate", 
      category: "Web App", 
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200", 
      color: "#f59e0b",
      description: "Luxury real estate portal with integrated 3D virtual tours and automated property valuation algorithms.",
      stats: { timeline: "7 Months", team: "10 People", tech: "Python, Vue.js, Three.js" }
    },
    { 
      title: "Swift Delivery", 
      category: "Mobile", 
      image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=1200", 
      color: "#14b8a6",
      description: "Hyper-local logistics platform reducing delivery times by 40% using real-time route optimization.",
      stats: { timeline: "4 Months", team: "6 People", tech: "Flutter, Firebase" }
    },
    { 
      title: "Charity CRM", 
      category: "Full Stack", 
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200", 
      color: "#8b5cf6",
      description: "A secure and scalable Charity Management CRM built with .NET Core and React. Features robust JWT authentication, refresh token mechanisms, and role-based access control (RBAC). Optimized for donor relationship management and high-integrity donation tracking.",
      stats: { timeline: "8 Months", team: "5 People", tech: ".NET Core, React, TS, SQL Server" }
    },
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Our <span className="text-primary italic">Masterpieces</span></h1>
            <p className="text-xl text-gray-400">
              A curated selection of our most ambitious projects, where innovation meets flawless execution.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${filter === cat ? 'bg-primary text-background' : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[450px] rounded-3xl overflow-hidden glass border-white/5"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <img 
                   src={project.image} 
                   alt={project.title} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
                   <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-primary font-bold tracking-widest text-xs uppercase mb-3 block">{project.category}</span>
                      <h3 className="text-3xl font-display font-bold text-white mb-6">
                         {project.title}
                      </h3>
                      
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-xl text-sm hover:bg-primary transition-colors opacity-0 group-hover:opacity-100 duration-300"
                      >
                         <Eye size={18} /> View Case Study
                      </button>
                   </div>
                </div>

                <div 
                   className="absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-0 group-hover:opacity-40 transition-opacity duration-700"
                   style={{ backgroundColor: project.color }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedProject(null)}
               className="absolute inset-0 bg-background/80 backdrop-blur-xl"
            />
            
            <motion.div 
              layoutId={selectedProject.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-surface border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-[90vh] md:h-auto"
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img src={selectedProject.image} alt="" className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
                
                <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">{selectedProject.category}</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">{selectedProject.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed mb-10">{selectedProject.description}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <Clock className="text-primary mb-2" size={20} />
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Duration</p>
                      <p className="text-white font-bold">{selectedProject.stats.timeline}</p>
                   </div>
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <Users className="text-secondary mb-2" size={20} />
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Team Size</p>
                      <p className="text-white font-bold">{selectedProject.stats.team}</p>
                   </div>
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <Globe className="text-white/60 mb-2" size={20} />
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Scope</p>
                      <p className="text-white font-bold">Global</p>
                   </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-white font-bold flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-primary" /> Key Technologies
                  </h4>
                  <p className="text-gray-400">{selectedProject.stats.tech}</p>
                </div>
                
                <button className="btn-primary mt-12 w-full justify-center">
                   Visit Live Platform
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Portfolio;
