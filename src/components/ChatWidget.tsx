import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Smile } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] h-[450px] glass-card shadow-2xl overflow-hidden flex flex-col !p-0"
          >
            {/* Header */}
            <div className="bg-primary p-6 text-background flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 p-1">
                   <img src="/api/placeholder/40/40" className="w-full h-full rounded-full object-cover" alt="Support" />
                </div>
                <div>
                  <h4 className="font-bold">SpineEdge Support</h4>
                  <p className="text-xs opacity-80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                    Online & Ready to Help
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:scale-110 transition-transform"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-grow p-6 space-y-4 overflow-y-auto bg-black/20">
              <div className="bg-white/5 rounded-2xl rounded-tl-none p-3 text-sm text-gray-300 max-w-[80%]">
                Hello! Thanks for visiting SpineEdge. How can we help you today?
              </div>
              <div className="bg-primary/10 border border-primary/20 rounded-2xl rounded-tr-none p-3 text-sm text-white max-w-[80%] ml-auto">
                I'm interested in a new website design.
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-surface/50">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type your message..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary focus:outline-none pr-20"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Smile size={18} className="text-gray-500 hover:text-white cursor-pointer" />
                  <button className="p-2 bg-primary text-background rounded-lg hover:scale-105 transition-transform">
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-primary text-background shadow-2xl flex items-center justify-center relative group"
      >
        <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-20 group-hover:hidden" />
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
