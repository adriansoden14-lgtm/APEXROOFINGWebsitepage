import { Phone, MessageCircle, Menu } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-brand-950 text-white sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Navigation - Left */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-bold uppercase tracking-wider">
          <a href="#services" className="hover:text-accent-500 transition-colors">Services</a>
          <a href="#locations" className="hover:text-accent-500 transition-colors">Locations</a>
          <a href="#about" className="hover:text-accent-500 transition-colors">About</a>
          <a href="#jobs" className="hover:text-accent-500 transition-colors">Jobs</a>
          <a href="#quote" className="hover:text-accent-500 transition-colors">Get Quote</a>
        </nav>

        {/* Logo - Center */}
        <div className="flex items-center gap-2 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <div className="flex flex-col items-center">
            <span className="font-black text-2xl tracking-widest text-white">
              APEX<span className="text-accent-500">ROOFING</span>
            </span>
          </div>
        </div>

        {/* Actions - Right */}
        <div className="flex items-center gap-3">
          <a href="#quote" className="hidden md:flex bg-accent-500 text-white hover:bg-accent-600 px-6 py-2 font-bold text-sm uppercase tracking-wider transition-colors">
            FREE Estimate
          </a>
          <a href="tel:5063159467" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-950 hover:bg-gray-200 transition-colors">
            <Phone className="w-5 h-5" />
          </a>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-950 hover:bg-gray-200 transition-colors">
            <MessageCircle className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center text-white hover:bg-accent-600 transition-colors lg:hidden">
            <Menu className="w-5 h-5" />
          </button>
        </div>

      </div>
    </header>
  );
}
