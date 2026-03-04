import { ArrowRight } from 'lucide-react';

export function TextTestimonials() {
  return (
    <section className="bg-brand-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-12">STORIES FROM HAPPY HOMEOWNERS</h2>
        
        <div className="flex items-center gap-4">
          <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 hover:bg-gray-900 transition-colors hidden sm:flex">
            <ArrowRight className="w-6 h-6 rotate-180" />
          </button>
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-brand-900 p-8 rounded-lg border border-white/5">
              <p className="text-white text-lg mb-6 leading-relaxed">
                "Apex Roofing transformed our home! The standing seam steel roof looks incredible, and we haven't worried about leaks since."
              </p>
              <p className="text-gray-400 font-bold uppercase tracking-wider">- EMILY R., TORONTO</p>
            </div>
            <div className="bg-brand-900 p-8 rounded-lg border border-white/5">
              <p className="text-white text-lg mb-6 leading-relaxed">
                "Professional crew, transparent communication, and drone documentation throughout. Best roofing experience ever!"
              </p>
              <p className="text-gray-400 font-bold uppercase tracking-wider">- Thomas B., Vaughan</p>
            </div>
          </div>

          <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 hover:bg-gray-900 transition-colors hidden sm:flex">
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex justify-center mt-8">
          <div className="w-3 h-3 rounded-full bg-black"></div>
        </div>
      </div>
    </section>
  );
}
