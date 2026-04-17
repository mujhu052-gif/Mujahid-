import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Youtube, Facebook, BarChart3, Users2, Zap, ArrowRight, Play, CheckCircle } from 'lucide-react';

const ServiceSection = ({ id, service, reverse = false }: { id: string, service: any, reverse?: boolean, key?: any }) => {
  return (
    <section id={id} className={`py-24 px-4 ${reverse ? 'bg-[#0a0a0a]' : 'bg-[#050505]'}`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className={`flex-1 ${reverse ? 'lg:order-2' : ''}`}>
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-black uppercase tracking-widest mb-6">
              <service.icon className="w-4 h-4" /> Service {service.number}
           </div>
           <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-6 leading-none">
              {service.title}
           </h2>
           <p className="text-gray-400 text-lg mb-8 font-medium leading-relaxed max-w-xl">
              {service.description}
           </p>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {service.benefits.map((benefit: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-sm text-gray-400 font-bold uppercase tracking-tight">
                   <div className="w-5 h-5 bg-yellow-500/10 rounded flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-yellow-500" />
                   </div>
                   {benefit}
                </div>
              ))}
           </div>

           <div className="space-y-4 mb-10">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] text-gray-500">How It Works</h4>
              <div className="space-y-3">
                 {service.steps.map((step: string, idx: number) => (
                    <div key={idx} className="flex gap-4">
                       <span className="text-yellow-500 font-black">0{idx + 1}</span>
                       <span className="text-gray-400 text-sm font-medium">{step}</span>
                    </div>
                 ))}
              </div>
           </div>

           <button className="px-10 py-5 bg-yellow-500 text-black font-black uppercase text-sm rounded-full flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
              Order This Service <ArrowRight className="w-4 h-4" />
           </button>
        </div>

        <div className={`flex-1 ${reverse ? 'lg:order-1' : ''}`}>
           <div className="aspect-video bg-gradient-to-br from-white/5 to-white/0 border border-white/5 rounded-[40px] flex items-center justify-center p-12 relative group overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-500/20 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
              <service.icon className="w-32 h-32 text-white/10 group-hover:text-yellow-500/20 transition-colors duration-500" />
              
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="p-4 bg-yellow-500 rounded-full text-black shadow-xl">
                    <Zap className="w-8 h-8 fill-current" />
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export const Services = () => {
  const services = [
    {
      number: '01',
      title: 'TikTok Monetization',
      description: 'We help you get your TikTok account fully approved and activated for monetization — including the TikTok Creator Fund, TikTok LIVE gifts, and the TikTok Creativity Program.',
      benefits: ['Start earning from videos', 'Unlock multiple streams', 'Safe policy-compliant', 'Expert auditing'],
      steps: ['Place order and share details', 'Account review and plan creation', 'Begin activation process', 'Receive status updates', 'Monetization confirmed'],
      icon: Smartphone
    },
    {
      number: '02',
      title: 'YouTube Monetization',
      description: 'Getting into the YouTube Partner Program (YPP) requires meeting specific milestones. Our team helps you reach those milestones safely and guides you through the application.',
      benefits: ['Earn ad revenue', 'Unlock Super Thanks', 'Fast-track YPP', 'Channel auditing'],
      steps: ['Share channel details', 'Design growth strategy', 'Fulfill YPP requirements', 'Submit application', 'Monetization goes live'],
      icon: Youtube
    },
    {
      number: '03',
      title: 'Facebook Monetization',
      description: 'Facebook offers several ways to earn money — including In-Stream Ads and Fan Subscriptions. We help you qualify for and activate these features on your page.',
      benefits: ['Activate In-Stream Ads', 'Earn from Stars', 'Steady Fan Subscriptions', 'Full policy setup'],
      steps: ['Share Page details', 'Review eligibility', 'Begin activation steps', 'Test features', 'Full guidance on usage'],
      icon: Facebook
    },
    {
      number: '04',
      title: 'Social Media Ads',
      description: 'We create and manage high-performing paid advertising campaigns on TikTok and Meta. Our specialists handle copy, strategy, and optimization for maximum results.',
      benefits: ['Targeted reach', 'Wasted budget eliminated', 'Regular reports', 'Continuous optimization'],
      steps: ['Discuss goals and offer', 'Build campaign strategy', 'Ads created and live', 'Daily monitoring', 'Weekly performance reports'],
      icon: BarChart3
    },
    {
      number: '05',
      title: 'Account Management',
      description: 'Running social media takes time and consistency. Our team handles everything from content planning and posting to growing your followers and brand presence.',
      benefits: ['Save hours weekly', 'High-quality content', 'Organic audience growth', 'Active brand presence'],
      steps: ['Brand and goal audit', 'Monthly content plan', 'Daily posting & community', 'Performance reporting', 'Continuous strategy shift'],
      icon: Users2
    }
  ];

  return (
    <div>
      <section className="pt-24 pb-20 px-4 text-center bg-[#0a0a0a]">
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">Our Services</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-8">
           Premium Growth Solutions
        </h2>
        <p className="max-w-xl mx-auto text-gray-500 font-medium">
           From monetization to full-scale account management, we provide the tools and expertise to build a lasting presence in the digital economy.
        </p>
      </section>

      {services.map((service, idx) => (
        <ServiceSection key={service.title} id={service.title.toLowerCase().replace(/ /g, '-')} service={service} reverse={idx % 2 !== 0} />
      ))}
    </div>
  );
};
