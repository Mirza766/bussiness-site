import { motion } from 'framer-motion';
import ContactSection from '../sections/Contact';

const ContactPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-16"
    >
      <div className="section-container pb-0 text-center">
         <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-display font-bold mb-8"
         >
            Start a <span className="gradient-text">Conversation</span>
         </motion.h1>
         <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to bring your vision to life? Tell us about your project, and let's explore how we can achieve greatness together.
         </p>
      </div>
      <ContactSection />
      
      {/* FAQ or extra info could go here */}
      <div className="section-container pb-32">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center h-full">
            <div className="space-y-4">
               <h3 className="text-xl font-bold text-white">General Inquiry</h3>
               <p className="text-gray-400">For general questions about our processes and services.</p>
               <a href="mailto:info@spineedge.com" className="text-primary font-bold block">info@spineedge.com</a>
            </div>
            <div className="space-y-4 border-x border-white/5 px-8">
               <h3 className="text-xl font-bold text-white">Support</h3>
               <p className="text-gray-400">Need help with an existing project or platform?</p>
               <a href="mailto:support@spineedge.com" className="text-primary font-bold block">support@spineedge.com</a>
            </div>
            <div className="space-y-4">
               <h3 className="text-xl font-bold text-white">Careers</h3>
               <p className="text-gray-400">Want to join our global team of innovators?</p>
               <a href="mailto:hr@spineedge.com" className="text-primary font-bold block">hr@spineedge.com</a>
            </div>
         </div>
      </div>
    </motion.div>
  );
};

export default ContactPage;
