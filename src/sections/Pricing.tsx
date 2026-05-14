import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '1,999',
    desc: 'Perfect for small startups looking to establish their digital presence.',
    features: ['Custom UI/UX Design', '5 Pages responsive web', 'SEO Optimization', '3 Months Support'],
    isPopular: false
  },
  {
    name: 'Professional',
    price: '4,999',
    desc: 'Ideal for growing businesses needing a powerful marketing engine.',
    features: ['Advanced Dashboards', '15 Pages responsive web', 'Full SEO Suite', 'CMS Integration', '1 Year Support'],
    isPopular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Bespoke solutions for global brands with complex requirements.',
    features: ['Micro-services architecture', 'Unlimited Pages', 'Security Audit', 'Dedicated Support', 'Brand Identity'],
    isPopular: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-surface/30 py-24 md:py-32">
      <div className="section-container">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Simple, Transparent <span className="text-primary italic">Pricing</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">No hidden fees. Choose a plan that fits your business stage.</p>
          <p className="text-gray-400 max-w-2xl mx-auto"> Pricing will be negotiable based on your requirements and technical scope.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card relative flex flex-col ${plan.isPopular ? 'border-primary ring-1 ring-primary/50' : ''}`}
            >
              {plan.isPopular && (
                <div className="absolute border border-primary bg-blue-500 -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="flex flex-col items-center mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-white">
                    {plan.price === 'Custom' ? 'Custom' : `$${plan.price}`}
                  </span>
                  {plan.price !== 'Custom' && <span className="text-gray-500 text-sm">/ project</span>}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{plan.desc}</p>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex gap-3 text-sm text-gray-300">
                    <Check size={18} className="text-primary shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
                plan.isPopular 
                  ? 'bg-primary text-white hover:bg-primary-hover active:scale-95' 
                  : 'bg-white/5 text-white hover:bg-white/10 active:scale-95'
              }`}>
                Get Started <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
