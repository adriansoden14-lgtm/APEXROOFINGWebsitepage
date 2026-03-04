import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-accent-600"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 to-transparent"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Protect Your Home Today.</h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Don't wait until it's too late. Get a free, no-obligation estimate from the top-rated roofing experts in your area.
          </p>
          
          <a href="tel:+1234567890" className="inline-flex items-center justify-center gap-3 bg-white text-accent-600 hover:bg-slate-100 px-10 py-5 rounded-full font-bold text-xl transition-all shadow-2xl hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]">
            <Phone className="w-6 h-6" />
            Call Now For A Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
