export function Warranty() {
  return (
    <section className="bg-brand-900 text-white flex flex-col md:flex-row">
      <div className="md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center">
        <h3 className="text-xl text-gray-400 uppercase tracking-widest mb-2 font-bold">OUR UNMATCHED</h3>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8">50 YEAR WARRANTY</h2>
        
        <p className="text-gray-300 mb-12 text-lg leading-relaxed">
          The Golden Pledge warranty offered by Apex Roofing to homeowners in the GTA and surrounding areas delivers comprehensive protection for both roofing materials and installation. Backed by GAF—one of North America's most trusted roofing manufacturers—this warranty ensures you receive a lifetime guarantee on the quality and workmanship of your new roof.
        </p>

        <div className="text-center mb-12">
          <h4 className="text-gray-400 uppercase tracking-widest mb-2 text-sm font-bold">SAVING SMALL MONEY TODAY -</h4>
          <h3 className="text-2xl font-black text-white mb-4">CAN COST YOU BIG TOMORROW</h3>
          <p className="text-gray-300 text-lg">
            Don't fall victim to a "promise" Sleep easy through every hurricane season, with our 25 year 100% FREE repair and replacement warranty!* BACKED by GAF
          </p>
        </div>

        <button className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded shadow-md transition-colors w-full max-w-md mx-auto">
          LEARN ABOUT OUR WARRANTY
        </button>
      </div>
      
      <div className="md:w-1/2 min-h-[400px]">
        <img 
          src="https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=2070&auto=format&fit=crop" 
          alt="Roof Shingles Texture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
}
