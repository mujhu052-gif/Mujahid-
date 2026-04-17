import React from 'react';
import { Check, ArrowRight, Zap, Target, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const PlanCard = ({ plan, highlight = false }: { plan: any, highlight?: boolean, key?: any }) => {
  return (
    <div className={`p-10 rounded-[48px] flex flex-col h-full border transition-all ${
      highlight 
        ? 'bg-gradient-to-br from-yellow-500 to-yellow-600 border-yellow-400 text-black scale-105 shadow-2xl shadow-yellow-500/20 z-10' 
        : 'bg-[#0a0a0a] border-white/5 text-white hover:border-white/10'
    }`}>
      <div className="mb-8">
        <div className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4 ${
          highlight ? 'bg-black text-white' : 'bg-yellow-500/10 text-yellow-500'
        }`}>
          {plan.badge}
        </div>
        <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-4">{plan.name}</h3>
        <p className={`text-sm font-medium ${highlight ? 'text-black/70' : 'text-gray-500'}`}>
          {plan.description}
        </p>
      </div>

      <div className="flex-grow space-y-4 mb-10">
        {plan.features.map((feature: string, idx: number) => (
          <div key={idx} className="flex gap-3 text-sm font-bold uppercase tracking-tight">
             <div className={`w-5 h-5 flex-shrink-0 rounded flex items-center justify-center ${highlight ? 'bg-black/10' : 'bg-yellow-500/10'}`}>
                <Check className={`w-3 h-3 ${highlight ? 'text-black' : 'text-yellow-500'}`} />
             </div>
             {feature}
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-black/10">
        <Link
          to="/contact"
          className={`w-full py-5 rounded-full font-black uppercase text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 ${
            highlight ? 'bg-black text-white hover:scale-[1.02]' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
          }`}
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export const Pricing = () => {
  const plans = [
    {
      name: 'Starter Plan',
      badge: 'Basic',
      description: 'Perfect for individuals and creators who are just getting started and need their first service.',
      features: ['1 core service (your choice)', 'Standard delivery timeline', 'Email and chat support', 'Progress updates in client panel', '1 revision included'],
      icon: Target
    },
    {
      name: 'Standard Plan',
      badge: 'Most Popular',
      description: 'Great for creators and small businesses who want to grow faster with multiple services.',
      features: ['Up to 3 services bundled', 'Faster delivery priority', 'Dedicated account manager', 'Priority email and live chat support', 'Weekly progress reports', '3 revisions included', 'Access to 1 AI tool of your choice'],
      icon: Zap,
      highlight: true
    },
    {
      name: 'Growth Plan',
      badge: 'Premium',
      description: 'Designed for businesses and serious creators who want the full WHS experience.',
      features: ['All services — full access', 'Fastest delivery (VIP queue)', 'Personal strategy consultant', '24/7 WhatsApp & live chat support', 'Daily progress updates', 'Unlimited revisions', 'Full AI tools store access', 'Monthly performance review call'],
      icon: Rocket
    }
  ];

  return (
    <div className="py-24 px-4 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">Pricing Plans</h1>
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase italic leading-none mb-8">
            Simple Plans for Every Stage
          </h2>
          <p className="max-w-xl mx-auto text-gray-500 font-medium">
            We believe every creator and business deserves access to expert help. 
            Flexible plans designed to match your specific goals and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-24">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} highlight={plan.highlight} />
          ))}
        </div>

        <div className="p-12 md:p-20 bg-[#050505] rounded-[64px] border border-white/5 text-center relative overflow-hidden">
           {/* Background glow */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl aspect-square bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
           
           <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-6">Need a custom quote?</h3>
           <p className="text-gray-500 max-w-xl mx-auto font-medium mb-12">
              Prices vary based on your specific needs and goals. Contact our team for a personalized quote — we are always transparent, fair, and flexible. No hidden fees, ever.
           </p>
           <Link
             to="/contact"
             className="px-12 py-6 bg-yellow-500 text-black font-black uppercase rounded-full hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-500/20"
           >
             Talk to Our Team
           </Link>
        </div>
      </div>
    </div>
  );
};
