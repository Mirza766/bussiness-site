import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, Search, X, CheckCircle, Clock, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Blog = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const posts = [
    {
      title: "The Future of Web Development in 2026",
      excerpt: "Explore the emerging trends that are shaping the next generation of web experiences, from AI-driven interfaces to spatial computing.",
      content: "The landscape of web development is shifting faster than ever. As we look toward 2026, several key technologies are moving from experimental to essential. AI-driven development isn't just about code generation—it's about creating intelligent, self-healing interfaces that adapt to user behavior in real-time. \n\nAt SpineEdge, we're already integrating spatial computing principles into web experiences, preparing for a future where the browser isn't just a 2D window, but an immersive gateway. This article dives deep into the hardware-software synergy required for the next decade of digital growth.",
      date: "Oct 12, 2025",
      author: "Alex Rivera",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200",
      readTime: "8 min read"
    },
    {
      title: "Why Minimalist Design is Still King",
      excerpt: "Deep dive into why minimalism continues to dominate the digital landscape and how to use it effectively in your next project.",
      content: "Minimalism isn't just about emptiness; it's about intentionality. In a world of digital noise, users crave clarity. We examine how the world's leading brands use white space, typography, and purposeful motion to create lasting impressions without overwhelming the user.",
      date: "Sep 28, 2025",
      author: "Sarah Chen",
      category: "Design",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
      readTime: "5 min read"
    },
    {
      title: "Optimizing Performance for React 19",
      excerpt: "Master the new features of React 19 to build blazing fast applications that provide a seamless user experience.",
      content: "React 19 brings massive improvements to the developer experience and application speed. From the new compiler to improved server components, we show you exactly how to refactor your existing apps for 10x better performance.",
      date: "Sep 15, 2025",
      author: "James Wilson",
      category: "Development",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
      readTime: "12 min read"
    },
    {
      title: "The Power of Storytelling in Branding",
      excerpt: "How to craft a compelling narrative that resonates with your audience and builds lasting brand loyalty.",
      content: "Brands are no longer just logos; they are characters in a user's story. We discuss the psychological framework of narrative branding and how to evoke emotions that drive decision-making.",
      date: "Aug 30, 2025",
      author: "Elena Rodriguez",
      category: "Strategy",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      readTime: "6 min read"
    }
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.loading('Subscribing...', { id: 'subscribe' });
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Thanks for subscribing!', { id: 'subscribe' });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 italic">Insights & <span className="gradient-text">Articles</span></h1>
            <p className="text-xl text-gray-400">
               Thought leadership, technical guides, and design inspiration from our expert team.
            </p>
          </div>
          
          <div className="relative w-full lg:w-80">
             <input 
                type="text" 
                placeholder="Search articles..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-primary focus:outline-none transition-all placeholder:text-gray-600 pl-14"
             />
             <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
           {/* Featured Post */}
           <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-2 group"
           >
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden glass border-white/10 mb-8 cursor-pointer" onClick={() => setSelectedPost(posts[0])}>
                 <img src={posts[0].image} alt={posts[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-primary text-background text-xs font-bold uppercase tracking-widest z-10">
                    Featured
                 </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-4">
                 <span className="flex items-center gap-1.5"><Calendar size={14} /> {posts[0].date}</span>
                 <span className="flex items-center gap-1.5"><User size={14} /> {posts[0].author}</span>
                 <span className="flex items-center gap-1.5"><Clock size={14} /> {posts[0].readTime}</span>
              </div>
              <h2 
                 onClick={() => setSelectedPost(posts[0])}
                 className="text-4xl font-display font-bold text-white mb-6 group-hover:text-primary transition-colors cursor-pointer leading-tight"
              >
                 {posts[0].title}
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-3xl">
                 {posts[0].excerpt}
              </p>
              <button 
                onClick={() => setSelectedPost(posts[0])}
                className="flex items-center gap-2 text-primary font-bold hover:gap-4 transition-all"
              >
                 Read Full Article <ArrowRight size={20} />
              </button>
           </motion.div>

           {/* Sidebar Posts */}
           <div className="space-y-10">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                 <span className="w-8 h-1 bg-primary rounded-full" /> Latest Feed
              </h3>
              {posts.slice(1).map((post, idx) => (
                 <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group"
                 >
                    <div className="flex items-center gap-6 mb-4 text-xs text-gray-500 uppercase font-bold tracking-widest">
                       <span className="text-secondary">{post.category}</span>
                       <span>{post.date}</span>
                    </div>
                    <h4 
                      onClick={() => setSelectedPost(post)}
                      className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors cursor-pointer leading-snug"
                    >
                       {post.title}
                    </h4>
                    <button 
                      onClick={() => setSelectedPost(post)}
                      className="text-sm font-bold text-white/40 group-hover:text-white transition-colors flex items-center gap-2"
                    >
                       View Post <ArrowRight size={14} />
                    </button>
                    <div className="h-[1px] w-full bg-white/5 mt-10" />
                 </motion.div>
              ))}
              
              <div className="glass-card bg-primary/5 border-primary/10 mt-12">
                  <AnimatePresence mode="wait">
                    {!subscribed ? (
                      <motion.div
                        key="subscription-form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <h4 className="text-xl font-bold text-white mb-4">Newsletter</h4>
                        <p className="text-sm text-gray-400 mb-6">Stay updated with our latest thoughts and industry news.</p>
                        <form onSubmit={handleSubscribe} className="space-y-3">
                           <input 
                              type="email" 
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none transition-all text-white"
                           />
                           <button type="submit" className="btn-primary w-full justify-center py-3 text-sm">
                              Subscribe
                           </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="success-message"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-4"
                      >
                        <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                           <CheckCircle size={24} />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Success!</h4>
                        <p className="text-sm text-gray-400">You've successfully subscribed to our newsletter.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
              </div>
           </div>
        </div>
      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setSelectedPost(null)}
               className="absolute inset-0 bg-background/90 backdrop-blur-xl"
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-surface border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 flex flex-col h-[90vh]"
            >
              <div className="h-64 sm:h-96 w-full relative shrink-0">
                <img src={selectedPost.image} alt="" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all z-20"
                >
                  <X size={20} />
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              </div>

              <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                   <span className="flex items-center gap-1.5"><Calendar size={14} /> {selectedPost.date}</span>
                   <span className="flex items-center gap-1.5"><User size={14} /> {selectedPost.author}</span>
                   <span className="flex items-center gap-1.5 font-bold text-secondary uppercase tracking-widest">{selectedPost.category}</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                  {selectedPost.title}
                </h2>
                
                <div className="prose prose-invert max-w-none text-gray-400 text-lg leading-relaxed mb-12">
                   <p className="mb-6 font-bold text-white">
                      {selectedPost.excerpt}
                   </p>
                   {selectedPost.content.split('\n\n').map((para: string, i: number) => (
                      <p key={i} className="mb-6">{para}</p>
                   ))}
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                         {selectedPost.author[0]}
                      </div>
                      <div>
                         <p className="text-white font-bold">{selectedPost.author}</p>
                         <p className="text-xs text-gray-500 uppercase tracking-widest">Thought Leader @ SpineEdge</p>
                      </div>
                   </div>
                   
                   <div className="flex gap-4">
                      {[Share2].map((Icon, i) => (
                        <button key={i} className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary/20 hover:text-primary transition-all">
                           <Icon size={18} />
                        </button>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Blog;
