import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, MessageCircle, Share2, CheckCircle2 } from 'lucide-react';
import { submitContactForm } from '../backend/services';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    console.log("Form Data: ",formData)
    const result = await submitContactForm(formData);
    console.log("Form Data: ",formData)
    if (result.success) {
      toast.success('Message sent successfully!');
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } else {
      toast.error('Failed to send message.');
      setErrorMsg('Failed to send message. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "hello@spineedge.com",
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+1 (234) 567 890",
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Silicon Valley, CA, USA",
      color: "text-white",
      bg: "bg-white/10"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="contact" className="relative bg-background py-24 md:py-32 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="section-container relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Get In Touch</span>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">Let's Create Something <span className="gradient-text">Exceptional</span> Together</h2>
          <p className="text-gray-400 text-lg">
            Whether you have a specific project in mind or just want to explore possibilities, our team is ready to help you push the boundaries of digital innovation.
          </p>
        </motion.div>

        <div className="glass-card !p-0 overflow-hidden shadow-2xl border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Form Side */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 md:p-12 lg:p-16"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <MessageSquare size={20} />
                </div>
                <h3 className="text-2xl font-bold text-white">Send us a message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {isSuccess && (
                  <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl flex items-center gap-3">
                    <CheckCircle2 size={20} />
                    <span>Message sent successfully! We'll get back to you soon.</span>
                  </div>
                )}
                {errorMsg && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white placeholder:text-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white placeholder:text-gray-600"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-1">Subject</label>
                  <select 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white appearance-none cursor-pointer"
                  >
                    <option value="General Inquiry" className="bg-[#1A1A1A] text-white">General Inquiry</option>
                    <option value="Project Proposal" className="bg-[#1A1A1A] text-white">Project Proposal</option>
                    <option value="Partnership" className="bg-[#1A1A1A] text-white">Partnership</option>
                    <option value="Career" className="bg-[#1A1A1A] text-white">Career</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell us about your vision..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white placeholder:text-gray-600 resize-none"
                  />
                </div>

                <motion.button 
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className={`btn-primary w-full justify-center group h-14 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Request'}</span>
                  {!isSubmitting && <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />}
                </motion.button>
              </form>
            </motion.div>

            {/* Info Side */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/[0.02] p-8 md:p-12 lg:p-16 border-l border-white/5 flex flex-col justify-between"
            >
              <div className="space-y-12">
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="space-y-10">
                    {contactInfo.map((info, index) => (
                      <motion.div key={index}  className="flex items-start gap-6 group">
                        <div className={`w-14 h-14 rounded-2xl ${info.bg} flex items-center justify-center ${info.color} shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                          {info.icon}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">{info.title}</h4>
                          <a 
                            href={info.title === "Email" ? `mailto:${info.value}` : info.title === "Phone" ? `tel:${info.value.replace(/\D/g,'')}` : "#"}
                            className="text-xl font-bold text-white group-hover:text-primary transition-colors cursor-pointer"
                          >
                            {info.value}
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <Clock size={20} className="text-primary" />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Response Time</p>
                      <p className="text-sm text-white font-medium">&lt; 24 Hours</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe size={20} className="text-secondary" />
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Available</p>
                      <p className="text-sm text-white font-medium">Worldwide</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <p className="text-gray-500 text-sm font-medium mb-6">Establish connection through our social networks</p>
                <div className="flex gap-4">
                  {[Globe, MessageCircle, Share2].map((Icon, idx) => (
                    <motion.a 
                      key={idx} 
                      href="#"
                      whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (idx * 0.1) }}
                      className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-gray-400 cursor-pointer transition-all duration-300"
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

