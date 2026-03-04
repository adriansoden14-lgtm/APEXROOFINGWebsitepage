import { Facebook, Instagram, Linkedin, Youtube, Music2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center gap-4">
          <a href="#" className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Facebook className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Youtube className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors">
            <Music2 className="w-5 h-5" /> {/* TikTok placeholder */}
          </a>
        </div>

        <div>
          <button className="bg-white text-black font-bold py-3 px-8 text-sm uppercase tracking-wider hover:bg-gray-200 transition-colors text-center">
            GET A FREE ESTIMATE<br/>
            <span className="text-xs font-normal">Click here</span>
          </button>
        </div>

        <div>
          <a href="tel:50650-ELITE" className="text-2xl font-bold hover:text-accent-500 transition-colors">
            Call 506-50-ELITE
          </a>
        </div>

      </div>
      <div className="bg-black py-4 text-center text-xs text-gray-500">
        All images and content contained on this website are copyright protected {new Date().getFullYear()} Apex Roofing Inc. - No content or images may be used without expressed consent.
      </div>
    </footer>
  );
}
