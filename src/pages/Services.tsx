import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { cn } from '../lib/utils';

export const Services = () => {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[20%] w-[40%] h-[60%] bg-yellow-500/5 blur-[120px] rounded-full animate-pulse" />
        </div>
        
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">Our Expertise</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-8">
           Premium Growth<br />Solutions
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 font-medium text-lg">
           From monetization to full-scale account management, we provide the tools and expertise to build a lasting presence in the digital economy.
        </p>
      </section>

      {/* Services Grid */}
      <section className="pb-32 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <Link 
                  to={`/services/${service.id}`}
                  className="block p-10 bg-[#0d0d0d] border border-white/5 rounded-[40px] hover:border-yellow-500/50 transition-all h-full relative z-10 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 text-6xl font-black text-white/5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-2 group-hover:-translate-y-2">
                    {service.number}
                  </div>

                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 bg-gradient-to-br ring-4 ring-white/5 group-hover:ring-yellow-500/20 transition-all", service.color)}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 group-hover:text-yellow-500 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-500 font-medium leading-relaxed mb-8">
                    {service.shortDescription}
                  </p>

                  <div className="space-y-3 mb-10">
                    {service.benefits.slice(0, 3).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs font-bold uppercase tracking-tight text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-yellow-500/50" /> {benefit}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500">Learn More</span>
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-500 transition-all">
                      <ArrowRight className="w-4 h-4 group-hover:text-black transition-colors" />
                    </div>
                  </div>
                </Link>

                {/* Hover Glow */}
                <div className={cn("absolute inset-0 blur-[60px] rounded-[40px] -z-10 opacity-0 group-hover:opacity-10 transition-opacity", service.color)} />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 bg-[#050505]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-yellow-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-yellow-500/20">
            <Zap className="w-10 h-10 text-yellow-500" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-8">
            Need something Custom?
          </h2>
          <p className="text-gray-400 text-lg font-medium mb-12">
            Don't see exactly what you're looking for? We offer bespoke social media strategy and implementation services tailored to your unique goals.
          </p>
          <Link 
            to="/contact"
            className="px-12 py-6 bg-yellow-500 text-black font-black uppercase rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(234,179,8,0.2)]"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};
