import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Globe, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { submitBooking } from '../backend/services';
import toast from 'react-hot-toast';

const Booking = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const minDate = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date || !formData.time) {
      setErrorMsg('Please select a date and time.');
      return;
    }

    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);
    const now = new Date();

    if (selectedDateTime < now) {
      setErrorMsg('Please select a future date and time.');
      return;
    }
    
    setIsSubmitting(true);
    setErrorMsg('');
    
    const result = await submitBooking(formData);
    
    if (result.success) {
      toast.success('Consultation booked!');
      setIsSuccess(true);
      setFormData({ ...formData, date: '', time: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } else {
      toast.error('Booking failed.');
      setErrorMsg('Failed to book consultation. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Book Your <span className="gradient-text">Discovery Session</span>
          </motion.h1>
          <p className="text-xl text-gray-400">
            Let's discuss your goals, challenges, and how SpineEdge can help you achieve digital excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-card bg-primary/5 border-primary/20 p-8 rounded-[2rem]">
              <h3 className="text-2xl font-bold text-white mb-6">Why book a call?</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Expert Audit</h4>
                    <p className="text-xs text-gray-500 mt-1">Free 30-min strategy session with our senior architects.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary shrink-0">
                    <Globe size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Tailored Plan</h4>
                    <p className="text-xs text-gray-500 mt-1">Get a custom roadmap specifically for your business growth.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Quick Response</h4>
                    <p className="text-xs text-gray-500 mt-1">Calls are usually matched within 24 business hours.</p>
                  </div>
                </li>
              </ul>
              
              <div className="mt-12 pt-8 border-t border-white/5">
                <p className="text-sm font-medium text-gray-400 mb-4 italic">"SpineEdge transformed our vision into a market-leading reality in record time."</p>
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/10" />
                   <p className="text-xs font-bold text-white tracking-widest uppercase">CEO, Harvel Corp</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Widget (Mockup/Calendly) */}
          <div className="lg:col-span-2">
            <div className="glass-card shadow-3xl p-4 md:p-8 rounded-[2.5rem] h-full min-h-[600px] flex flex-col items-center justify-center text-center relative overflow-hidden">
               {/* This is where a Calendly embed would go */}
               <form onSubmit={handleSubmit} className="relative z-10 w-full max-w-md">
                 <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-8 animate-pulse">
                    <Calendar size={40} />
                 </div>
                 <h3 className="text-3xl font-bold text-white mb-4">Select Date & Time</h3>
                 <p className="text-gray-400 mb-8">Choose a slot that works for you. Our calendar automatically detects your local timezone.</p>
                 
                 {isSuccess && (
                   <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 text-left">
                     <CheckCircle2 size={20} className="shrink-0" />
                     <span className="text-sm">Consultation booked successfully! We'll send you an invite shortly.</span>
                   </div>
                 )}
                 {errorMsg && (
                   <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-left text-sm">
                     {errorMsg}
                   </div>
                 )}

                 <div className="space-y-4 mb-8 text-left">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Date</label>
                      <input 
                        type="date"
                        name="date"
                        required
                        min={minDate}
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400 ml-1">Time</label>
                      <input 
                        type="time"
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary focus:bg-white/[0.08] focus:outline-none transition-all duration-300 text-white"
                      />
                    </div>
                 </div>
                 
                 <button 
                   type="submit"
                   disabled={isSubmitting}
                   className={`btn-primary w-full justify-center group h-14 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                 >
                    <span>{isSubmitting ? 'Booking...' : 'Confirm Booking'}</span>
                    {!isSubmitting && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                 </button>
                 
                 <p className="text-xs text-gray-600 mt-6">Secure 256-bit encrypted connection</p>
               </form>
               
               {/* Background Glow */}
               <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -mr-48 -mt-48" />
               <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -ml-48 -mb-48" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Booking;
