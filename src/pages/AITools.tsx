import React from 'react';
import { motion } from 'motion/react';
import { Bot, Image, Video, Settings, BarChart, Briefcase, Zap, ArrowUpRight, Search } from 'lucide-react';

const ToolCard = ({ tool }: { tool: any, key?: any }) => (
  <div className="group bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8 hover:border-yellow-500/50 transition-all flex flex-col h-full hover:translate-y-[-8px]">
     <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-yellow-500 transition-colors">
        <tool.icon className="w-8 h-8 text-yellow-500 group-hover:text-black transition-colors" />
     </div>
     <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4">{tool.name}</h3>
     <p className="text-gray-500 font-medium text-sm leading-relaxed mb-8 flex-grow">
        {tool.description}
     </p>
     <div className="space-y-3 mb-8">
        {tool.features.map((feature: string, idx: number) => (
           <div key={idx} className="flex items-center gap-2 text-xs font-bold uppercase tracking-tight text-gray-400">
              <Zap className="w-3 h-3 text-yellow-500" /> {feature}
           </div>
        ))}
     </div>
     <button className="w-full py-4 bg-white/5 border border-white/10 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-yellow-500 hover:text-black transition-all flex items-center justify-center gap-2">
        Get Access Now <ArrowUpRight className="w-4 h-4" />
     </button>
  </div>
);

export const AITools = () => {
  const tools = [
    {
      name: 'CaptionAI Pro',
      category: 'Content',
      description: 'Automatically generates viral-ready captions and hashtags for TikTok, Instagram, and YouTube. Just paste your topic.',
      features: ['20+ Languages', 'High Engagement', 'Instant Choice'],
      icon: Bot
    },
    {
      name: 'ThumbnailMaker AI',
      category: 'Design',
      description: 'Create professional YouTube and TikTok thumbnails using AI. No design skills needed. Choose a template and download.',
      features: ['100+ Templates', 'One-Click Design', 'High Contrast'],
      icon: Image
    },
    {
      name: 'ScriptBot Studio',
      category: 'Content',
      description: 'Generate full video scripts for any niche in under 60 seconds. Perfect for YouTubers, TikTokers, and podcast hosts.',
      features: ['Tonal Variety', 'Hooks & CTAs', 'Viral Structure'],
      icon: Video
    },
    {
      name: 'SocialFlow Automator',
      category: 'Automation',
      description: 'Schedule and auto-post content across all your social platforms from one dashboard. Set it once and never worry.',
      features: ['Multi-platform', 'Smart Timing', 'Auto-scheduling'],
      icon: Settings
    }
  ];

  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero */}
      <section className="pt-32 pb-24 px-4 text-center border-b border-white/5">
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">AI Tools Store</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-12">
          Work Smarter with AI
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 font-medium text-lg leading-relaxed mb-12">
          The future of work is AI-powered. We have carefully selected and tested the best AI tools available today to save you time and supercharge your output.
        </p>
        
        <div className="max-w-md mx-auto relative group">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-yellow-500 transition-colors" />
           <input 
             type="text" 
             placeholder="Search for a tool..." 
             className="w-full bg-[#050505] border border-white/10 py-5 pl-16 pr-6 rounded-full font-bold focus:outline-none focus:border-yellow-500 transition-all text-sm"
           />
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 mb-20 justify-center">
             {['All Tools', 'Content', 'Design', 'Video', 'Automation', 'Analytics', 'Productivity'].map(cat => (
               <button key={cat} className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all">
                  {cat}
               </button>
             ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* How to access */}
      <section className="py-24 px-4 bg-[#050505]">
         <div className="max-w-5xl mx-auto rounded-[64px] bg-[#0a0a0a] border border-white/5 p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-yellow-500/5 blur-[100px] rounded-full" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
               <div>
                  <h3 className="text-sm font-black text-yellow-500 uppercase tracking-[0.3em] mb-4">How it Works</h3>
                  <h4 className="text-4xl font-black uppercase italic tracking-tighter mb-8 leading-none">Access Any Tool in Steps</h4>
                  <div className="space-y-6">
                     {[
                       'Browse the store and find the tool you want',
                       'Click "Get Access" and complete payment',
                       'Access details sent instantly to your dashboard',
                       'Log in and start using immediately'
                     ].map((step, idx) => (
                       <div key={idx} className="flex gap-4">
                          <span className="text-yellow-500 font-black">0{idx + 1}</span>
                          <p className="text-gray-400 font-medium">{step}</p>
                       </div>
                     ))}
                  </div>
               </div>
               <div className="bg-[#050505] rounded-3xl p-8 border border-white/10 text-center">
                  <Briefcase className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
                  <h5 className="text-xl font-black uppercase italic tracking-tight mb-4">WHS Business Suite</h5>
                  <p className="text-gray-600 text-sm font-medium mb-8">
                     Get full access to every tool in the store with our Growth Plan.
                  </p>
                  <Link to="/pricing" className="text-yellow-500 font-black uppercase text-xs tracking-widest border-b-2 border-yellow-500 pb-1">See Growth Plan</Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};
import { Link } from 'react-router-dom';
