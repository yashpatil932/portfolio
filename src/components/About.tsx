import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../constants';

export default function About() {
  return (
    <section id="about" className="section-padding bg-black text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square border border-white/10 rounded-full flex items-center justify-center p-12">
             <div className="w-full h-full border border-white/5 rounded-full overflow-hidden relative">
                <img 
                  src="https://i.ibb.co/8L32JF8T/Chat-GPT-Image-May-17-2026-11-51-17-PM.png" 
                  alt="Integrity and Influence"
                  className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-10 left-0 right-0 text-center">
                   <h2 className="text-3xl font-serif italic text-amber-accent">Integrity</h2>
                   <div className="h-px w-12 bg-white/20 mx-auto my-2" />
                   <h2 className="text-xl font-serif tracking-widest uppercase text-white">Influence</h2>
                </div>
             </div>
          </div>
          {/* Subtle floating labels */}
          <div className="absolute top-0 right-0 text-[10px] tracking-[0.4em] font-bold text-amber-accent uppercase opacity-60">Mentorship</div>
          <div className="absolute bottom-10 left-0 text-[10px] tracking-[0.4em] font-bold text-amber-accent uppercase opacity-60">Growth</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="heading-label mb-6 text-amber-accent">Our Philosophy</h2>
          <h3 className="text-6xl font-serif mb-10 text-white leading-tight">
            Driven by Passion, <br />
            <span className="text-amber-accent italic">Guided by Influence.</span>
          </h3>
          <div className="space-y-8 text-gray-400 text-lg leading-relaxed font-serif">
            <p>
              {PERSONAL_INFO.bio}
            </p>
            <p className="italic text-gray-300">
              "The strength of a community is measured by the growth of its individual members. We don't just connect; we catalyze transformation."
            </p>
          </div>
          
          <div className="mt-16 flex items-center gap-16">
            <div className="glass-dark px-10 py-8 rounded-[40px] border-white/5">
              <div className="text-4xl font-serif text-amber-accent mb-1">100%</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">Dedication</div>
            </div>
            <div className="glass-dark px-10 py-8 rounded-[40px] border-white/5">
              <div className="text-4xl font-serif text-amber-accent mb-1">Globally</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">Connected</div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[150px] -z-0" />
    </section>
  );
}
