export function WelcomeInfo() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">Welcome To</h3>
          <h2 className="text-5xl md:text-6xl font-black text-brand-950 mb-4">APEX ROOFING</h2>
          <h4 className="text-2xl font-bold text-brand-900 mb-6">Steel Roofing GTA</h4>
          <p className="text-lg text-brand-950 font-medium max-w-3xl mx-auto">
            Tired of repairs? Upgrade to a roof that lasts decades.<br/>
            Call <a href="tel:5063151868" className="font-bold hover:text-accent-600 transition-colors">506-315-1868</a> for your free quote—premium steel roofing the GTA trusts!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div className="text-gray-700 text-lg leading-relaxed">
            <p className="mb-6">
              Canadian winters test everything. Freezing rain hammers down, snowstorms pile up, and summer humidity pushes your home to its limits. If you are tired of patching and worrying about your roof every season, discover what all-steel roofing can do. At <span className="text-accent-600 font-bold">Apex Roofing</span>, we deliver engineered steel roof systems that laugh at extreme weather.
            </p>
            <div className="mb-4">
              <strong className="block text-brand-950 underline decoration-2 underline-offset-4 mb-1">Telephone:</strong>
              <a href="tel:5063159467" className="hover:text-accent-600 transition-colors">506-315-9467</a>
            </div>
            <div className="mb-8">
              <strong className="block text-brand-950 underline decoration-2 underline-offset-4 mb-1">Email:</strong>
              <a href="mailto:info@apexroofing.ca" className="hover:text-accent-600 transition-colors">info@apexroofing.ca</a>
            </div>
            <button className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-3 px-8 rounded shadow-md transition-colors">
              Get Directions
            </button>
          </div>
          
          <div className="rounded-lg overflow-hidden shadow-xl">
            {/* Placeholder for a map or office image */}
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" 
              alt="Roofing House" 
              className="w-full h-[400px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
