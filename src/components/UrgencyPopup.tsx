import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, X, AlertTriangle } from 'lucide-react';

export function UrgencyPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000); // Show after 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:w-96 z-50 bg-brand-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-accent-600 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-bold">
              <AlertTriangle className="w-5 h-5" />
              <span>Emergency Service</span>
            </div>
            <button onClick={() => setIsVisible(false)} className="text-white/80 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">
            <p className="text-slate-200 font-medium mb-4 text-lg">
              Need Emergency Service? Call Now – We're Available 24/7.
            </p>
            <a href="tel:+1234567890" className="w-full flex items-center justify-center gap-2 bg-white text-brand-900 hover:bg-slate-100 px-6 py-3 rounded-xl font-bold transition-colors">
              <Phone className="w-5 h-5" />
              Call (555) 123-4567
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
