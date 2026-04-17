import React from 'react';
import { Mail, MessageCircle, Phone, MapPin, Send, Shield } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero */}
      <section className="pt-32 pb-24 px-4 text-center">
        <h1 className="text-sm font-black text-yellow-500 uppercase tracking-[0.4em] mb-4">Contact Us</h1>
        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-12">
          Let's Talk.
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 font-medium text-lg leading-relaxed">
           Have a question? Ready to get started? Our friendly team in Dubai is always here to help. Reach out through any of the channels below.
        </p>
      </section>

      {/* Contact Grid */}
      <section className="py-24 px-4 bg-[#050505] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
           {/* Form */}
           <div className="bg-[#0a0a0a] border border-white/5 rounded-[64px] p-12 md:p-16">
              <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-10">Send a Message</h3>
              <form className="space-y-6">
                 <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full bg-[#050505] border border-white/10 p-5 rounded-2xl font-bold focus:outline-none focus:border-yellow-500 transition-all text-sm"
                    />
                 </div>
                 <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="you@email.com" 
                      className="w-full bg-[#050505] border border-white/10 p-5 rounded-2xl font-bold focus:outline-none focus:border-yellow-500 transition-all text-sm"
                    />
                 </div>
                 <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Service Interested In</label>
                    <select className="w-full bg-[#050505] border border-white/10 p-5 rounded-2xl font-bold focus:outline-none focus:border-yellow-500 transition-all text-sm appearance-none">
                       <option>TikTok Monetization</option>
                       <option>YouTube Monetization</option>
                       <option>Facebook Monetization</option>
                       <option>Social Media Ads</option>
                       <option>Account Management</option>
                       <option>AI Tools</option>
                       <option>Other / Consulting</option>
                    </select>
                 </div>
                 <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Your Message</label>
                    <textarea 
                      rows={4} 
                      placeholder="How can we help you?" 
                      className="w-full bg-[#050505] border border-white/10 p-5 rounded-2xl font-bold focus:outline-none focus:border-yellow-500 transition-all text-sm resize-none"
                    />
                 </div>
                 <button className="w-full py-6 bg-yellow-500 text-black font-black uppercase rounded-full flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Send My Message <Send className="w-5 h-5" />
                 </button>
                 <div className="flex items-center gap-3 text-[10px] text-gray-600 font-bold uppercase tracking-wider justify-center pt-4">
                    <Shield className="w-4 h-4 text-yellow-500/50" />
                    We reply within 24 hours. Your information is secure.
                 </div>
              </form>
           </div>

           {/* Info */}
           <div className="flex flex-col justify-center space-y-12">
              {[
                { icon: Mail, title: 'Email Support', detail: 'support@whsdigital.com', desc: 'Send us a detailed message and our team will reply within 24 hours.' },
                { icon: MessageCircle, title: 'Live Chat', detail: 'On Website', desc: 'Chat with us in real-time directly on this website. Available 24/7.' },
                { icon: Phone, title: 'WhatsApp', detail: '+971 Dubai Office', desc: 'Prefer messaging? Reach us on WhatsApp for quick questions and answers.' },
                { icon: MapPin, title: 'Our Location', detail: 'Dubai, UAE', desc: 'Serving clients globally from the heart of the modern digital world.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-8 group">
                   <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-all">
                      <item.icon className="w-6 h-6 text-gray-400 group-hover:text-black transition-colors" />
                   </div>
                   <div>
                      <h4 className="text-sm font-black text-yellow-500 uppercase tracking-widest mb-1">{item.title}</h4>
                      <div className="text-2xl font-black uppercase italic tracking-tighter mb-2">{item.detail}</div>
                      <p className="text-gray-500 font-medium text-sm leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
        
        {/* Background glow */}
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[60%] bg-yellow-500/5 blur-[120px] rounded-full -z-10" />
      </section>
    </div>
  );
};
