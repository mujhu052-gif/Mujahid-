import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const BlogPost = ({ post }: { post: any, key?: any }) => (
  <div className="group bg-[#0a0a0a] border border-white/5 rounded-[40px] overflow-hidden hover:border-yellow-500/50 transition-all flex flex-col">
     <div className="aspect-video bg-[#050505] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <Tag className="w-12 h-12 text-white/5 transition-transform group-hover:scale-125 group-hover:text-yellow-500/10" />
     </div>
     <div className="p-8 md:p-10 flex flex-col flex-grow">
        <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-gray-600 mb-6">
           <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> March 24, 2025</span>
           <span className="flex items-center gap-1.5 text-yellow-500/70"><Tag className="w-3.5 h-3.5" /> {post.category}</span>
        </div>
        <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 leading-tight group-hover:text-yellow-500 transition-colors">
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 flex-grow">
          {post.excerpt}
        </p>
        <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white group-hover:text-yellow-500 transition-colors">
           Read Full Article <ArrowRight className="w-4 h-4" />
        </button>
     </div>
  </div>
);

export const Blog = () => {
  const posts = [
    {
      title: "How to Get Monetized on TikTok in 2025",
      excerpt: "A step by step guide to unlocking the Creator Fund and Creativity Program from any country.",
      category: "Monetization"
    },
    {
      title: "5 Common Mistakes with Facebook Ads",
      excerpt: "Are you wasting your budget? Learn the critical errors most small businesses make with Meta advertising.",
      category: "Paid Ads"
    },
    {
      title: "YouTube Partner Program: 2025 Complete Guide",
      excerpt: "Everything you need to know before applying for YPP, from watch time to content guidelines.",
      category: "YouTube"
    },
    {
      title: "Top AI Tools for Content Creators",
      excerpt: "The ultimate list of AI-powered tools that actually save you time and improve your viral potential.",
      category: "Software"
    },
    {
      title: "How to Grow from 0 to 10k on TikTok",
      excerpt: "The proven WHS method for rapid organic growth without spending a dollar on promotion.",
      category: "Growth"
    },
    {
      title: "Dubai's Digital Economy for Creators",
      excerpt: "Why staying in the modern hub of the Middle East is the best move for professional creators in 2025.",
      category: "Lifestyle"
    }
  ];

  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero */}
      <section className="pt-32 pb-24 px-4 text-center">
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">WHS Blog</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-12">
           Expert Insights.
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 font-medium text-lg leading-relaxed mb-12">
          Stay ahead of the curve with real advice on growth, monetization, and AI tools from the market-leading experts at WHS.
        </p>
      </section>

      {/* Grid */}
      <section className="py-24 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <BlogPost key={idx} post={post} />
            ))}
          </div>
          
          <div className="mt-20 text-center">
             <button className="px-12 py-5 bg-white/5 border border-white/10 rounded-full font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-all">
                Load More Articles
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};
