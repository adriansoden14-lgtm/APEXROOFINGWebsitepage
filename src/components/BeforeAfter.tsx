import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function BeforeAfter() {
  return (
    <section className="py-24 bg-brand-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Real Results. Real Protection.</h2>
          <p className="text-lg text-slate-400">Swipe to see the transformation. We turn damaged, aging roofs into durable, beautiful assets.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Project 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-white/20">Before</div>
            <div className="absolute top-4 right-4 z-10 bg-accent-600 px-3 py-1 rounded-full text-sm font-bold shadow-lg">After</div>
            
            <div className="flex h-[400px]">
              <div className="w-1/2 relative border-r border-white/20">
                <img src="https://images.unsplash.com/photo-1605814578580-001090623223?q=80&w=1000&auto=format&fit=crop" alt="Damaged Roof" className="w-full h-full object-cover grayscale opacity-70" referrerPolicy="no-referrer" />
              </div>
              <div className="w-1/2 relative">
                <img src="https://images.unsplash.com/photo-1605814578580-001090623223?q=80&w=1000&auto=format&fit=crop" alt="New Roof" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <ArrowRight className="w-5 h-5 text-brand-900" />
              </div>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative rounded-2xl overflow-hidden border border-white/10"
          >
            <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-white/20">Before</div>
            <div className="absolute top-4 right-4 z-10 bg-accent-600 px-3 py-1 rounded-full text-sm font-bold shadow-lg">After</div>
            
            <div className="flex h-[400px]">
              <div className="w-1/2 relative border-r border-white/20">
                <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" alt="Old Shingles" className="w-full h-full object-cover grayscale opacity-70" referrerPolicy="no-referrer" />
              </div>
              <div className="w-1/2 relative">
                <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" alt="New Shingles" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]">
                <ArrowRight className="w-5 h-5 text-brand-900" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
