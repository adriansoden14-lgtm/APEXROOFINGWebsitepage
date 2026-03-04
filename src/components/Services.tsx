import { motion } from 'motion/react';
import { Hammer, Home, Droplets, Layers, Square, FileText } from 'lucide-react';

const services = [
  { icon: Hammer, title: 'Roof Repairs', desc: 'Fast, reliable fixes for leaks, missing shingles, and storm damage to protect your home.' },
  { icon: Home, title: 'Full Roof Replacement', desc: 'Premium materials and expert installation for a roof that lasts decades.' },
  { icon: Droplets, title: 'Emergency Leak Repair', desc: '24/7 rapid response to stop water damage before it destroys your interior.' },
  { icon: Layers, title: 'Shingle & Metal Roofing', desc: 'Top-tier architectural shingles and durable metal roofing options.' },
  { icon: Square, title: 'Flat Roof Services', desc: 'Specialized coatings, repairs, and installations for commercial and residential flat roofs.' },
  { icon: FileText, title: 'Insurance Claims Assistance', desc: 'We work directly with your insurance to ensure you get the coverage you deserve.' },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-brand-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Expert Roofing Services</h2>
          <p className="text-lg text-slate-400">We don't just fix roofs; we provide peace of mind. Every service is executed with precision, high-quality materials, and a commitment to excellence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-950 border border-white/5 hover:border-accent-500/50 p-8 rounded-2xl transition-colors group"
            >
              <div className="w-14 h-14 bg-brand-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent-600 transition-colors">
                <service.icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
