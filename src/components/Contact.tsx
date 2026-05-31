import { motion } from 'motion/react';
import { Instagram, Send, ExternalLink, MessageCircle, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function InstagramFeed() {
  const posts = [
    { id: '1', url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=400' },
    { id: '2', url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=400' },
    { id: '3', url: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=400' },
    { id: '4', url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400' },
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="mesh-gradient-1 opacity-10" />
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-10 mb-12 relative z-10">
        <div className="flex items-center gap-8">
           <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400">Follow @coachishwari</span>
           <div className="flex gap-3">
              {posts.map((post) => (
                <div key={post.id} className="w-14 h-14 bg-gray-100 rounded-2xl overflow-hidden border-2 border-white shadow-sm hover:scale-110 transition-transform cursor-pointer">
                  <img src={post.url} alt="Feed" className="w-full h-full object-cover" />
                </div>
              ))}
           </div>
        </div>

        <a 
          href={PERSONAL_INFO.instagramLink}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 px-8 py-4 glass rounded-full hover:bg-black hover:text-white transition-all group"
        >
          <Instagram size={20} />
          <span className="font-bold uppercase tracking-widest text-[10px]">Premium Social Hub</span>
          <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-padding bg-[#f9f9f9] relative overflow-hidden">
      {/* Background Floats */}
      <div className="absolute right-10 bottom-40 flex flex-col gap-4 z-20">
         <motion.div whileHover={{ scale: 1.1 }} className="w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center cursor-pointer border border-gray-50"><MessageCircle size={24} className="text-accent" /></motion.div>
         <motion.div whileHover={{ scale: 1.1 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-12 h-12 bg-black text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer"><ArrowRight size={24} className="-rotate-90" /></motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="heading-label mb-6">Get In Touch</h2>
            <h3 className="text-7xl font-serif mb-10 text-black leading-none">Let's Build <br /><span className="italic text-accent">Your Legacy.</span></h3>
            <p className="text-gray-500 mb-16 max-w-md leading-relaxed text-lg font-serif italic">
              "The best way to predict the future is to create it through meaningful connections and strategic mentorship."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Inquiries</div>
                <div className="text-xl font-serif text-black">{PERSONAL_INFO.email}</div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Networking Hub</div>
                <div className="text-xl font-serif text-black">@coachishwari</div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-12 glass rounded-[60px] relative"
          >
            <form className="space-y-8">
              <div className="space-y-6">
                <div>
                  <input type="text" className="w-full bg-white/50 border border-white rounded-[24px] px-8 py-5 focus:outline-none focus:border-accent transition-colors placeholder:text-gray-400" placeholder="NAME" />
                </div>
                <div>
                  <input type="email" className="w-full bg-white/50 border border-white rounded-[24px] px-8 py-5 focus:outline-none focus:border-accent transition-colors placeholder:text-gray-400" placeholder="EMAIL ADDRESS" />
                </div>
                <div>
                  <textarea rows={4} className="w-full bg-white/50 border border-white rounded-[24px] px-8 py-5 focus:outline-none focus:border-accent transition-colors placeholder:text-gray-400" placeholder="YOUR VISION..."></textarea>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 bg-black text-white rounded-[24px] font-bold uppercase tracking-[0.3em] text-[10px] flex items-center justify-center gap-4 hover:bg-accent transition-colors group"
              >
                Send Request
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
