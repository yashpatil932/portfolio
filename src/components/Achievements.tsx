import { motion } from 'motion/react';
import { ACHIEVEMENTS, TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export default function Achievements() {
  return (
    <>
      <section id="impact" className="py-24 bg-white relative overflow-hidden">
        <div className="mesh-gradient-2 opacity-30" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[40px]"
            >
              <div className="text-5xl md:text-6xl font-serif font-bold mb-2 text-black">
                {item.value}<span className="text-accent">{item.suffix}</span>
              </div>
              <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-[#f9f9f9] overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="heading-label mb-4">Testimonials</h2>
              <h3 className="text-6xl font-serif text-black leading-none">Voices of <br /><span className="italic text-accent">Excellence</span></h3>
            </div>
            <p className="text-gray-500 max-w-xs text-sm italic font-serif">
              "Building legacies through shared vision and relentless growth guidance."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-10 glass rounded-[60px] relative hover:shadow-xl transition-shadow group"
              >
                <Quote className="absolute top-8 right-8 text-accent/10 group-hover:text-accent/20 transition-colors" size={56} />
                <p className="text-lg italic text-gray-700 mb-10 font-serif leading-relaxed relative z-10">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden" />
                  <div>
                    <div className="font-bold text-black text-sm uppercase tracking-wider">{t.name}</div>
                    <div className="text-[10px] text-accent font-bold uppercase tracking-widest mt-0.5">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
