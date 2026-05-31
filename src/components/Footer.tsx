import { PERSONAL_INFO } from '../constants';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-black text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-serif font-bold text-xl rounded-sm">IL</div>
            <span className="text-xs tracking-[0.3em] font-semibold uppercase">Ishwari Lokhande</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest font-bold opacity-60">
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#services" className="hover:text-gold transition-colors">Services</a>
            <a href="#expertise" className="hover:text-gold transition-colors">Expertise</a>
            <a href="#contact" className="hover:text-gold transition-colors">Contact</a>
          </div>
        </div>

        <div className="h-px w-full bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Ishwari Lokhande. All rights reserved.</p>
          <div className="flex items-center gap-2">
            Built with <Heart size={14} className="text-accent fill-accent" /> for growth and empowerment.
          </div>
        </div>
      </div>
    </footer>
  );
}
