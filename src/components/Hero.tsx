import { motion } from 'motion/react';
import { ArrowRight, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#f9f9f9]">
      {/* Background Mesh Gradients */}
      <div className="mesh-gradient-1" />
      <div className="mesh-gradient-2" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column: Hero & Bio */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="md:col-span-4 flex flex-col justify-center gap-8"
        >
           <div className="space-y-2">
              <h2 className="heading-label">Entrepreneur & Mentor</h2>
              <h1 className="text-6xl md:text-7xl font-serif text-black leading-[0.9]">
                 Connecting<br />
                 <span className="text-accent italic">People.</span>
              </h1>
              <p className="text-lg text-gray-500 font-serif italic">
                 {PERSONAL_INFO.title}
              </p>
           </div>
           
           <p className="glass p-8 rounded-[40px] text-sm leading-relaxed text-gray-700">
             {PERSONAL_INFO.bio}
           </p>

           <div className="flex gap-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-gray-800 transition-colors"
              >
                Growth Journey
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border border-gray-200 text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-gray-50 transition-colors"
              >
                Connect
              </motion.button>
           </div>
        </motion.div>

        {/* Center Column: Visual Presence */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="md:col-span-4 flex flex-col justify-center items-center relative"
        >
           <div className="w-full aspect-[4/5] bg-gray-100 rounded-[60px] overflow-hidden border-[12px] border-white shadow-2xl relative group">
              <img 
                src="https://i.ibb.co/8gK70xh4/Whats-App-Image-2026-05-17-at-11-07-02-PM.jpg" 
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-end justify-center pb-8">
                 <div className="text-white/80 text-[10px] tracking-[0.3em] font-bold uppercase">Premium Brand Portrait</div>
              </div>
           </div>

           {/* Floating Tags */}
           <motion.div 
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute top-1/2 -right-6 bg-white/90 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-lg border border-white text-[10px] font-bold tracking-tighter"
           >
             ✨ LEADERSHIP
           </motion.div>
           <motion.div 
             animate={{ y: [0, 10, 0] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute bottom-1/4 -left-6 bg-white/90 backdrop-blur-xl px-5 py-4 rounded-2xl shadow-lg border border-white text-[10px] font-bold tracking-tighter"
           >
             🚀 BUSINESS GROWTH
           </motion.div>
        </motion.div>

        {/* Right Column: Services & Stats Preview */}
        <div className="md:col-span-4 flex flex-col justify-center gap-6">
           <div className="grid grid-cols-2 gap-4">
              <div className="glass p-6 rounded-[32px]">
                 <h3 className="text-3xl font-serif text-amber-accent">1000+</h3>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-2">People Guided</p>
              </div>
              <div className="glass p-6 rounded-[32px]">
                 <h3 className="text-3xl font-serif text-accent">200+</h3>
                 <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mt-2">Connections</p>
              </div>
           </div>

           <div className="bg-black text-white p-8 rounded-[40px] shadow-xl relative overflow-hidden">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 text-amber-accent">Expertise</h3>
              <ul className="space-y-4">
                {['Business Mentorship', 'Networking Guidance', 'Personal Development', 'Community Building'].map((item) => (
                  <li key={item} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                    <span className="text-sm font-medium opacity-80 group-hover:opacity-100">{item}</span>
                    <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-[10px] group-hover:bg-amber-accent group-hover:border-transparent transition-all">
                      →
                    </div>
                  </li>
                ))}
              </ul>
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-accent/10 blur-[80px]" />
           </div>
        </div>
      </div>
    </section>
  );
}
