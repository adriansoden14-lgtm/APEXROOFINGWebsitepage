import { motion } from 'framer-motion';
import { Home, Wrench, Building2 } from 'lucide-react';
import { FloatingPaths } from './ui/background-paths';
import { Button } from './ui/button';

export function Hero() {
  const title = "APEX ROOFING";
  const words = title.split(" ");

  return (
    <section className="relative min-h-screen pt-12 pb-20 lg:pt-20 lg:pb-24 overflow-hidden bg-brand-950 flex items-center">
      {/* Big Title Photo Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1632759145355-9d0075f081d3?q=80&w=2070&auto=format&fit=crop" 
          alt="Roofing Professional" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/80 to-brand-950/40"></div>
      </div>
      
      {/* Animated Background Paths */}
      <div className="absolute inset-0 z-0 opacity-60">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Content (Animated Title) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tighter">
              {words.map((word, wordIndex) => (
                  <span
                      key={wordIndex}
                      className="inline-block mr-4 last:mr-0"
                  >
                      {word.split("").map((letter, letterIndex) => (
                          <motion.span
                              key={`${wordIndex}-${letterIndex}`}
                              initial={{ y: 100, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{
                                  delay:
                                      wordIndex * 0.1 +
                                      letterIndex * 0.03,
                                  type: "spring",
                                  stiffness: 150,
                                  damping: 25,
                              }}
                              className="inline-block text-transparent bg-clip-text 
                              bg-gradient-to-r from-white to-white/80"
                          >
                              {letter}
                          </motion.span>
                      ))}
                  </span>
              ))}
            </h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                GET YOUR <span className="text-accent-500">FREE</span> QUOTE TODAY!
              </h2>
              <p className="text-xl text-gray-300 font-medium max-w-md mx-auto lg:mx-0 leading-snug mb-8">
                Premium roofing solutions in the GTA. Fill out this short form and we will send you a detailed proposal to your exact property measurements.
              </p>
              
              <div className="inline-block group relative bg-gradient-to-b from-white/10 to-white/5 p-px rounded-2xl backdrop-blur-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <Button
                      variant="ghost"
                      className="rounded-[1.15rem] px-8 py-6 text-lg font-bold backdrop-blur-md 
                      bg-accent-500 hover:bg-accent-600 text-white transition-all duration-300 
                      group-hover:-translate-y-0.5 border border-white/10 hover:shadow-md"
                      onClick={() => {
                          document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                  >
                      <span className="opacity-90 group-hover:opacity-100 transition-opacity">
                          Discover Excellence
                      </span>
                      <span className="ml-3 opacity-70 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300">
                          →
                      </span>
                  </Button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Form Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-2xl max-w-lg mx-auto w-full relative z-20 border border-gray-100"
            id="quote"
          >
            <div className="mb-6">
              <div className="text-sm text-gray-500 mb-2 font-bold uppercase tracking-wider">Step 1 of 8</div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-accent-500 h-2.5 rounded-full" style={{ width: '12%' }}></div>
              </div>
              <div className="text-xs font-bold text-gray-700 mt-1">12%</div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Service Area <span className="text-accent-500">*</span></label>
                <select className="w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 bg-gray-50">
                  <option>Select your area...</option>
                  <option>Toronto</option>
                  <option>Mississauga</option>
                  <option>Brampton</option>
                  <option>Vaughan</option>
                  <option>Markham</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">For a home or a business? <span className="text-accent-500">*</span></label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-200 rounded-lg hover:border-accent-500 transition-colors">
                    <input type="radio" name="property_type" className="w-4 h-4 text-accent-500 focus:ring-accent-500" defaultChecked />
                    <span className="text-gray-700 font-medium">Residential</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer p-3 border border-gray-200 rounded-lg hover:border-accent-500 transition-colors">
                    <input type="radio" name="property_type" className="w-4 h-4 text-accent-500 focus:ring-accent-500" />
                    <span className="text-gray-700 font-medium">Commercial</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-center text-lg font-bold text-gray-900 mb-4">Type of Project <span className="text-accent-500">*</span></label>
                <div className="grid grid-cols-3 gap-3">
                  <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-xl hover:border-accent-500 transition-colors focus:border-accent-500 focus:bg-gray-50 group">
                    <Home className="w-8 h-8 text-gray-400 group-hover:text-accent-500 mb-2 transition-colors" />
                    <span className="text-xs font-bold text-gray-700">Replace</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-xl hover:border-accent-500 transition-colors focus:border-accent-500 focus:bg-gray-50 group">
                    <Wrench className="w-8 h-8 text-gray-400 group-hover:text-accent-500 mb-2 transition-colors" />
                    <span className="text-xs font-bold text-gray-700">Repair</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-xl hover:border-accent-500 transition-colors focus:border-accent-500 focus:bg-gray-50 group">
                    <Building2 className="w-8 h-8 text-gray-400 group-hover:text-accent-500 mb-2 transition-colors" />
                    <span className="text-xs font-bold text-gray-700 text-center">New Build</span>
                  </button>
                </div>
              </div>

              <button className="w-full bg-accent-500 hover:bg-accent-600 text-white font-bold text-lg py-4 rounded-xl transition-colors mt-4 shadow-lg shadow-accent-500/30">
                Next Step
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
