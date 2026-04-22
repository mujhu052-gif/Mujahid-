import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { servicesData } from '../data/servicesData';
import { ArrowLeft, CheckCircle2, Zap, Shield, HelpCircle, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';

export const ServiceDetail = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = servicesData.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Service Not Found</h1>
        <Link to="/services" className="text-yellow-500 hover:underline">Back to Services</Link>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0a0a0a] text-white pb-20"
    >
      {/* Header / Hero */}
      <section className="relative pt-20 pb-20 px-4 border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className={cn("absolute top-[-20%] left-[-10%] w-[50%] h-[80%] blur-[120px] rounded-full opacity-10", service.color)} />
        </div>

        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => navigate('/services')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12 text-sm font-bold uppercase tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </button>

          <div className="flex flex-col md:flex-row items-start gap-8 mb-12">
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl shrink-0 bg-gradient-to-br", service.color)}>
              <Icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-yellow-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-white/5">
                Service {service.number}
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic leading-none mb-6">
                {service.title}
              </h1>
              <p className="text-xl text-gray-400 font-medium leading-relaxed">
                {service.shortDescription}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 bg-yellow-500/10 rounded-2xl flex items-center justify-center">
                   <DollarSign className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Pricing Starts From</div>
                   <div className="text-2xl font-black italic">{service.price.split(' - ')[0]}</div>
                </div>
             </div>
             <div className="p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center">
                   <Zap className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Standard Delivery</div>
                   <div className="text-2xl font-black italic">7-14 Days</div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-16">
            {/* Description */}
            <div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight mb-8 flex items-center gap-3">
                <div className="w-8 h-1 bg-yellow-500" /> Overview
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed font-medium">
                {service.description}
              </p>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight mb-8">What You Get</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <CheckCircle2 className="w-6 h-6 text-yellow-500 shrink-0" />
                    <span className="font-bold text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight mb-8">Process & Delivery</h3>
              <div className="space-y-4">
                {service.steps.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-6 p-6 rounded-2xl bg-white/[0.01] border border-white/5 group hover:border-yellow-500/20 transition-all">
                    <div className="text-4xl font-black text-white/5 group-hover:text-yellow-500/20 transition-colors">0{idx + 1}</div>
                    <p className="text-gray-400 font-bold uppercase tracking-tight">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
             {/* Pricing Card */}
             <div className="p-10 bg-yellow-500 text-black rounded-[40px] shadow-2xl">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-70 flex items-center gap-2">
                   <DollarSign className="w-4 h-4" /> Pricing Details
                </h4>
                <div className="text-5xl font-black italic mb-6 tracking-tighter">{service.price}</div>
                <div className="space-y-4 mb-8">
                   <div className="flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 shrink-0 mt-1" />
                      <p className="text-sm font-bold leading-snug">{service.pricingExplanation}</p>
                   </div>
                </div>
                <Link 
                  to="/contact" 
                  className="w-full py-5 bg-black text-white rounded-full font-black uppercase text-sm block text-center hover:scale-105 transition-transform active:scale-95 shadow-xl shadow-black/20"
                >
                  Order This Service
                </Link>
             </div>

             {/* Security/Trust Card */}
             <div className="p-8 bg-white/5 rounded-[40px] border border-white/10">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2 text-yellow-500">
                   <Shield className="w-4 h-4" /> Trust & Security
                </h4>
                <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">
                   {service.additionalInfo}
                </p>
                <div className="flex items-center gap-3 grayscale opacity-30 mt-8">
                   <div className="w-10 h-10 bg-white rounded-full" />
                   <div className="w-10 h-10 bg-white rounded-full" />
                   <div className="w-10 h-10 bg-white rounded-full" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-20 px-4 bg-[#050505]">
         <div className="max-w-7xl mx-auto">
            <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-12">Other Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {servicesData.filter(s => s.id !== serviceId).slice(0, 4).map(s => (
                  <Link 
                    key={s.id} 
                    to={`/services/${s.id}`}
                    className="p-8 bg-[#0a0a0a] border border-white/5 rounded-3xl hover:border-yellow-500/50 transition-all hover:translate-y-[-4px] group"
                  >
                     <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br", s.color)}>
                        <s.icon className="w-6 h-6 text-white" />
                     </div>
                     <h4 className="text-lg font-black uppercase italic mb-2 group-hover:text-yellow-500 transition-colors">{s.title}</h4>
                     <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Learn More</p>
                  </Link>
               ))}
            </div>
         </div>
      </section>
    </motion.div>
  );
};
