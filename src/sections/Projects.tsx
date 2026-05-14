import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Charity Management CRM',
    category: 'Full Stack / Admin',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    color: 'from-purple-600/20 to-indigo-600/20'
  },
  {
    id: 2,
    title: 'Holio eCommerce Redesign',
    category: 'E-Commerce / UI UX',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
    color: 'from-blue-600/20 to-cyan-600/20'
  },
  {
    id: 3,
    title: 'Cello Branding Design',
    category: 'Branding / Identity',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1000',
    color: 'from-teal-600/20 to-emerald-600/20'
  },
  {
    id: 4,
    title: 'Windy App UI/UX Design',
    category: 'Mobile App / SaaS',
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=1000',
    color: 'from-purple-600/20 to-pink-600/20'
  },
  {
    id: 5,
    title: 'ProGear Web Application Design',
    category: 'Enterprise / Dashboards',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000',
    color: 'from-orange-600/20 to-amber-600/20'
  }
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section id="projects" className="bg-background py-24 md:py-32 overflow-hidden">
      <div className="section-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Our Creative <span className="text-secondary italic">Projects</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A selection of our most impactful work, where strategy meets stunning design and flawless execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Project List */}
          <div className="flex flex-col gap-4">
            {projects.map((project) => (
              <button
                key={project.id}
                onMouseEnter={() => setActiveTab(project.id)}
                className={`group text-left p-6 rounded-2xl transition-all duration-500 border relative overflow-hidden ${
                  activeTab === project.id 
                    ? 'bg-white/10 border-white/20' 
                    : 'bg-transparent border-transparent hover:border-white/10 hover:bg-white/5'
                }`}
              >
                {activeTab === project.id && (
                  <motion.div 
                    layoutId="active-bg"
                    className={`absolute inset-0 bg-gradient-to-r ${project.color} -z-10`}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                      activeTab === project.id ? 'bg-secondary text-black' : 'bg-white/10 text-white'
                    }`}>
                      {project.id}
                    </span>
                    <div>
                      <h3 className={`text-xl md:text-2xl font-bold transition-colors ${
                        activeTab === project.id ? 'text-white' : 'text-gray-500'
                      }`}>
                        {project.title}
                      </h3>
                      <p className={`text-sm mt-1 transition-opacity ${
                        activeTab === project.id ? 'opacity-100 text-gray-400' : 'opacity-0'
                      }`}>
                        {project.category}
                      </p>
                    </div>
                  </div>
                  <div className={`transition-all duration-300 ${
                    activeTab === project.id ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  }`}>
                    <ArrowUpRight className="text-secondary" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Project Showcase Display */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass border-white/20 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img 
                  src={projects.find(p => p.id === activeTab)?.image} 
                  alt="Project Preview" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-10">
                   <button className="w-fit flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold text-sm transform transition hover:scale-105 active:scale-95">
                      View Project <ExternalLink size={16} />
                   </button>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Floating UI Decorative Elements */}
            <div className="absolute top-6 left-6 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/50" />
              <div className="w-3 h-3 rounded-full bg-green-400/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
