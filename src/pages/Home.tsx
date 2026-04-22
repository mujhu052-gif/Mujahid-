import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Rocket, TrendingUp, Users, Shield, Zap, Globe, MessageSquare, Play, CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { servicesData } from '../data/servicesData';

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-40 md:pb-52 px-4">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-yellow-500/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] bg-blue-500/10 blur-[120px] rounded-full delay-1000 animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 uppercase italic font-display">
              Grow Your Social Media.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Earn More.</span> Work Smarter.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              WHS helps creators, businesses, and brands unlock monetization on TikTok, YouTube, and Facebook — while powering your work with cutting-edge AI tools.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                to="/services"
                className="w-full sm:w-auto px-10 py-5 bg-yellow-500 text-black font-black text-lg rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(234,179,8,0.3)] uppercase tracking-tighter flex items-center justify-center gap-2"
              >
                Get Started Today <Zap className="w-5 h-5 fill-current" />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all flex items-center justify-center"
              >
                See What We Do
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              <span className="flex items-center gap-2"><Globe className="w-4 h-4" /> Dubai-Based Agency</span>
              <span className="flex items-center gap-2"><Users className="w-4 h-4" /> 500+ Happy Clients</span>
              <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Social Platform Experts</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-[#050505] px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-black text-yellow-500 uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">Everything You Need to Succeed Online</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={`/services/${service.id}`}
                    className="group block p-10 bg-[#0a0a0a] border border-white/5 rounded-[40px] hover:border-yellow-500/50 transition-all hover:translate-y-[-8px] h-full"
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-gradient-to-br ring-4 ring-white/5 group-hover:ring-yellow-500/20 transition-all", service.color)}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-2xl font-black mb-4 uppercase italic tracking-tight group-hover:text-yellow-500 transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-gray-500 leading-relaxed font-medium mb-6">
                      {service.shortDescription}
                    </p>
                    <div className="flex items-center text-xs font-black uppercase tracking-widest text-yellow-500 gap-2">
                       Learn More <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <Link
                to="/ai-tools"
                className="group block p-10 bg-[#0a0a0a] border border-white/5 rounded-[40px] hover:border-yellow-500/50 transition-all hover:translate-y-[-8px] h-full relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 text-4xl font-black text-yellow-500/5 uppercase italic">AI Tools</div>
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-yellow-500 transition-colors">
                  <Zap className="w-7 h-7 text-yellow-500 group-hover:text-black transition-colors" />
                </div>
                <h4 className="text-2xl font-black mb-4 uppercase italic tracking-tight">AI Tools store</h4>
                <p className="text-gray-500 leading-relaxed font-medium mb-6">
                  Access powerful custom AI tools for content creation, automation, and channel growth.
                </p>
                <div className="flex items-center text-xs font-black uppercase tracking-widest text-gray-400 gap-2">
                   Explore Store <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-sm font-black text-yellow-500 uppercase tracking-[0.3em] mb-4">Why WHS?</h2>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-8">Built for the Modern Creator Economy</h3>
            <div className="space-y-8">
              {[
                { title: 'Proven Results', desc: 'We have helped hundreds achieve real, measurable results on social media.' },
                { title: 'Dubai-Based, Global Reach', desc: 'Serving clients across Middle East, Europe, Asia, and beyond from Dubai.' },
                { title: 'Always Up to Date', desc: 'Our team stays ahead of every algorithm update and policy change.' },
                { title: 'Real Human Support', desc: 'Never alone. Our support team is always available to answer questions.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-6">
                  <div className="flex-shrink-0 mt-1">
                    <CheckCircle2 className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{item.title}</h4>
                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="aspect-[4/5] rounded-[48px] bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 overflow-hidden p-2">
                <div className="w-full h-full rounded-[40px] bg-[#050505] flex flex-col items-center justify-center p-12 text-center">
                   <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-yellow-500/20">
                      <Globe className="w-12 h-12 text-black" />
                   </div>
                   <h4 className="text-3xl font-black italic uppercase mb-4 tracking-tighter">Dubai Hub</h4>
                   <p className="text-gray-500 text-lg font-medium leading-relaxed">
                      "Operating from the heart of Dubai — one of the world's leading business hubs — we combine local luxury with global expertise."
                   </p>
                </div>
             </div>
             {/* Decorative element */}
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-500/20 blur-[60px] rounded-full -z-10" />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">Real Stories from Real Clients</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Ahmed K.', role: 'Content Creator, UAE', text: "WHS sorted my TikTok monetization in just a few weeks. Now I earn every single month. Absolutely worth it." },
              { name: 'Fatima R.', role: 'Business Owner, Saudi Arabia', text: "Their Meta Ads team is incredible. Our sales doubled in 30 days. Beyond anything we expected." },
              { name: 'James O.', role: 'YouTuber, UK', text: "The channel growth was 40% in two months. Their knowledge of platform management is unmatched." },
            ].map((testimonial, idx) => (
              <div key={idx} className="p-10 bg-[#0a0a0a] border border-white/5 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-8xl font-black text-white/[0.03] leading-none pointer-events-none group-hover:text-yellow-500/10 transition-colors">
                  "
                </div>
                <p className="text-lg text-gray-400 mb-8 italic leading-relaxed z-10 relative">
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="font-bold text-white uppercase tracking-tight">{testimonial.name}</h4>
                  <p className="text-yellow-500 text-xs font-black uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic mb-8 leading-none">
            Ready to Start Growing?
          </h2>
          <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto font-medium">
            Join hundreds of creators and businesses who have already chosen WHS to grow their income and presence. It only takes a minute to start.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/login"
              className="w-full sm:w-auto px-12 py-6 bg-yellow-500 text-black font-black text-xl rounded-full hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-500/20 uppercase tracking-tighter"
            >
              Create Your Free Account
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-12 py-6 bg-white/5 border border-white/10 text-white font-bold text-xl rounded-full hover:bg-white/10 transition-all uppercase"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
        
        {/* Decorative Blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl aspect-square bg-yellow-500/10 blur-[150px] rounded-full -z-10" />
      </section>
    </div>
  );
};
