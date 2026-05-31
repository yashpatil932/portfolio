/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import Achievements from './components/Achievements';
import InstagramFeed, { Contact } from './components/Contact';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { PERSONAL_INFO } from './constants';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative text-black bg-white selection:bg-accent selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Expertise />
        <Achievements />
        <InstagramFeed />
        <Contact />
      </main>

      <Footer />

      {/* Floating Action Button - WhatsApp */}
      <motion.a
        href={`https://wa.me/${PERSONAL_INFO.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:shadow-xl transition-shadow"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}

