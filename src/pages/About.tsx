import React from 'react';
import { motion } from 'motion/react';
import { Globe, Target, Eye, Users } from 'lucide-react';

export const About = () => {
  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero */}
      <section className="pt-32 pb-24 px-4 text-center">
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">Our Story</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-12">
          Born in Dubai.<br /> Built for the World.
        </h2>
        <div className="max-w-3xl mx-auto space-y-8 text-gray-400 text-lg font-medium leading-relaxed">
          <p>
            WHS Social Media Management and Software was founded with one clear goal: to make digital success accessible to everyone. We started as a small team of passionate social media experts based in Dubai.
          </p>
          <p>
            We quickly realized that creators and businesses all over the world were struggling with the same challenges — how to get monetized, how to grow, and how to stay consistent in an ever-changing digital landscape.
          </p>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
           <div className="p-16 bg-[#0a0a0a] border border-white/5 rounded-[64px] group hover:border-yellow-500/30 transition-all">
              <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                 <Target className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-3xl font-black uppercase italic italic tracking-tighter mb-6">Our Mission</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                 To empower creators, entrepreneurs, and businesses worldwide by giving them the tools, strategies, and expert support they need to turn social media into a sustainable source of income and growth.
              </p>
           </div>
           <div className="p-16 bg-[#0a0a0a] border border-white/5 rounded-[64px] group hover:border-yellow-500/30 transition-all">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                 <Eye className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-3xl font-black uppercase italic italic tracking-tighter mb-6">Our Vision</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                 To become the most trusted social media and digital services agency in the world — known for delivering real results, building real relationships, and making real differences in our clients' lives.
              </p>
           </div>
        </div>
      </section>

      {/* Why We Started */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
           <h2 className="text-ism font-black text-yellow-500 uppercase tracking-[0.3em] mb-4 text-sm">Why We Started</h2>
           <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-8 mb-12 leading-none">We Felt the Problem Ourselves</h3>
           <p className="text-gray-400 text-lg font-medium leading-relaxed mb-16">
              Before WHS existed, our founders were creators and marketers struggling to navigate the complex world of platform monetization. The requirements were confusing, the rules kept changing, and there was no reliable place to get expert help. We built WHS because we knew what it felt like to be stuck.
           </p>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: 'Founded', val: '2023' },
                 { label: 'Experts', val: '24+' },
                 { label: 'Clients', val: '500+' },
                 { label: 'Retention', val: '92%' },
               ].map(stat => (
                 <div key={stat.label} className="p-8 bg-[#050505] rounded-3xl border border-white/5">
                    <div className="text-3xl font-black text-white mb-2 tracking-tighter italic">{stat.val}</div>
                    <div className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{stat.label}</div>
                 </div>
               ))}
           </div>
        </div>
      </section>
    </div>
  );
};
