import { ArrowRight } from 'lucide-react';

export function Showcase() {
  return (
    <section className="bg-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop" 
            alt="Showcase House" 
            className="w-full rounded-lg shadow-xl"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="md:w-1/2">
          <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">OUR PROJECT</h3>
          <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">SHOWCASE</h2>
          <p className="text-lg text-gray-700 mb-8">
            Take a look at our projects from beginning to end. Take note of the progression images you will receive as part of your roofing project with Apex Roofing. Keeping you informed at every stage of the project is our priority.
          </p>
          <button className="bg-accent-500 hover:bg-accent-600 text-white font-bold py-4 px-8 rounded shadow-md transition-colors w-full sm:w-auto text-center">
             PROJECT GALLERY <br/>
             <span className="text-xs font-normal">CLICK HERE TO VIEW</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <h3 className="text-2xl text-gray-500 uppercase tracking-widest mb-2 font-bold text-center">STEEL ROOFING IN THE GTA</h3>
        <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-12 text-center">PROJECTS</h2>

        <div className="flex items-center gap-4">
          <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 hover:bg-gray-800 transition-colors">
            <ArrowRight className="w-6 h-6 rotate-180" />
          </button>
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-300 h-48 rounded flex items-end p-6">
              <div>
                <div className="font-bold text-brand-950 uppercase tracking-wider">DECLAN CLARK</div>
                <div className="text-gray-700">21 Marjorie St • Toronto, ON M4M2Y4</div>
              </div>
            </div>
            <div className="bg-gray-300 h-48 rounded flex items-end p-6">
              <div>
                <div className="font-bold text-brand-950 uppercase tracking-wider">VICKI HARNETT</div>
                <div className="text-gray-700">99 Upton St • Mississauga, ON L5B2H3</div>
              </div>
            </div>
          </div>

          <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shrink-0 hover:bg-gray-800 transition-colors">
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
