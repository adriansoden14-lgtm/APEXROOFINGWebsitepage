import { motion } from 'motion/react';
import { Award, Shield, Zap, DollarSign, CheckCircle, Star } from 'lucide-react';

const features = [
  { icon: Award, title: '15+ Years Experience', desc: 'Decades of hands-on expertise in local roofing.' },
  { icon: Shield, title: 'Licensed & Insured', desc: 'Fully credentialed for your complete protection.' },
  { icon: Zap, title: 'Fast Response Times', desc: 'We arrive quickly to minimize damage and stress.' },
  { icon: DollarSign, title: 'Transparent Pricing', desc: 'No hidden fees, just honest, upfront quotes.' },
  { icon: CheckCircle, title: 'Warranty-Backed Work', desc: 'We stand behind our craftsmanship 100%.' },
  { icon: Star, title: '5-Star Rated Service', desc: 'Hundreds of satisfied homeowners in the area.' },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-brand-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Homeowners Trust Us</h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Your roof is your home's first line of defense. You can't afford to hire amateurs. We bring elite craftsmanship, premium materials, and unmatched reliability to every project.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="mt-1">
                    <feature.icon className="w-6 h-6 text-accent-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-600/20 to-transparent rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1548611716-3001bea089ce?q=80&w=2070&auto=format&fit=crop" 
              alt="Roofing Team" 
              className="relative rounded-3xl shadow-2xl border border-white/10 object-cover h-[600px] w-full"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-brand-800 p-6 rounded-2xl border border-white/10 shadow-xl flex items-center gap-4">
              <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                15+
              </div>
              <div>
                <div className="font-bold text-lg">Years of</div>
                <div className="text-slate-400">Excellence</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
