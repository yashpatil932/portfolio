import { motion } from 'motion/react';
import { SKILLS, SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export default function Expertise() {
  return (
    <>
      <section id="expertise" className="section-padding bg-[#f9f9f9] relative overflow-hidden">
        <div className="mesh-gradient-1 opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="heading-label mb-4">Core Expertise</h2>
            <h3 className="text-5xl font-serif text-black">Skills that Drive <span className="italic text-accent">Impact</span></h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-[40px] hover:border-accent hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <span className="font-serif italic text-xl">{index + 1}</span>
                </div>
                <h4 className="text-xl font-serif font-bold mb-3">{skill.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section-padding bg-black overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-3 gap-20">
            <div className="lg:col-span-1">
              <h2 className="text-[11px] font-bold text-amber-accent uppercase tracking-[0.4em] mb-4">Our Services</h2>
              <h3 className="text-5xl font-serif mb-8 text-white">How I Can <br /><span className="text-amber-accent italic">Help You</span> Grow</h3>
              <p className="text-gray-400 mb-10 leading-relaxed">
                Whether you are starting a new business or looking to expand your existing network, I provide the strategic guidance you need to thrive.
              </p>
              <div className="p-8 glass-dark text-white rounded-[40px] relative overflow-hidden">
                 <div className="relative z-10">
                    <h4 className="text-2xl font-serif italic mb-2">Ready to scale?</h4>
                    <p className="text-gray-400 text-sm mb-8">Access my private networking community today.</p>
                    <a 
                      href="https://surveyheart.com/form/696b0d0a31fccd4a51cdf6a0?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAR26BxleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAacalhtOxQ7teA8Qllsz5K-D60bV2flfNVMWcIHIdCHDd4Z7FPf6a6gd6hbqxg_aem_HRc4sfLgWKhxP_3gndjhMQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs font-bold uppercase tracking-[0.2em] bg-amber-accent px-6 py-3 rounded-full hover:bg-amber-700 transition-colors"
                    >
                      Join Community
                    </a>
                 </div>
                 <div className="absolute top-0 right-0 w-32 h-32 bg-amber-accent/10 blur-[80px]" />
              </div>
            </div>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-10 glass-dark rounded-[40px] group cursor-default hover:bg-white hover:border-transparent transition-all duration-500"
                >
                  <CheckCircle2 className="text-amber-accent mb-6 group-hover:text-accent transition-colors" size={32} />
                  <h4 className="text-2xl font-serif font-bold mb-4 text-white group-hover:text-black transition-colors">{service.title}</h4>
                  <p className="text-gray-400 text-sm group-hover:text-gray-600 transition-colors leading-relaxed">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-1/3 h-full bg-accent/5 blur-[120px] -z-0" />
      </section>
    </>
  );
}
