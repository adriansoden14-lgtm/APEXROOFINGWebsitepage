import { ContainerScroll } from './ui/container-scroll-animation';

export function ContentSections() {
  return (
    <div className="bg-white">
      {/* Section 1 */}
      <section className="py-16 max-w-5xl mx-auto px-4 text-center">
        <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">STEEL ROOFING COLORS & STYLES</h3>
        <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">MATCH YOUR STYLE WITHOUT COMPROMISING STRENGTH!</h2>
        <p className="text-lg text-gray-700 mb-4">
          Today's steel roofing supplies offer a stunning variety for any architectural style. Choose from premium colors that resist fading for decades—classic charcoal, earthy bronze, coastal blue, or bold statement colors.
        </p>
        <p className="text-lg text-gray-700">
          Profile options include standing seam, corrugated patterns, and steel shingles, each delivering durability with unique appeal.
        </p>
      </section>

      {/* Section 2 */}
      <section className="py-16 bg-gray-50 border-t border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">WHY STEEL ROOFING IN THE GTA</h3>
            <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-4">HOMEOWNERS CHOOSE</h2>
            <p className="text-lg font-bold text-brand-950">Don't settle for "good enough"—demand bulletproof protection!</p>
          </div>
          
          <div className="max-w-3xl mx-auto text-lg text-gray-700 space-y-6">
            <p>
              Apex Roofing is the only roofing company in the GTA combining commercial-grade safety, tech-based transparency, drone-verified inspections, and no-smoking crews on every project. We're not just steel roof installers near me—we are raising the standard.
            </p>
            <p className="font-bold text-brand-950">What Makes Our Steel Roofing Different:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>50+ year lifespan</strong> vs. 15-20 years for asphalt</li>
              <li><strong>Energy savings up to 25%</strong> through summer</li>
              <li><strong>Storm-rated for 190 km/h winds</strong></li>
              <li><strong>100% recyclable materials</strong></li>
            </ul>
            <p>
              Standing seam steel roof systems deliver architectural beauty with concealed fasteners and zero leak vulnerabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Drone Image Break with ContainerScroll */}
      <div className="bg-brand-950 overflow-hidden">
        <ContainerScroll
          titleComponent={
            <>
              <h3 className="text-xl text-accent-500 uppercase tracking-widest mb-2 font-bold">PRECISION ENGINEERING</h3>
              <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
                DRONE-VERIFIED <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-white">
                  INSPECTIONS
                </span>
              </h1>
            </>
          }
        >
          <div className="w-full h-full relative">
            <img 
              src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2065&auto=format&fit=crop" 
              alt="Roof Blueprint" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-900/40 mix-blend-multiply"></div>
            {/* Mocking the blueprint overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="border-2 border-green-400 w-3/4 h-3/4 relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6 text-green-400 font-mono text-sm bg-black/50 px-2">10'11"</div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 text-green-400 font-mono text-sm bg-black/50 px-2">12'3"</div>
                  <div className="absolute left-0 top-1/2 -translate-x-10 -translate-y-1/2 text-green-400 font-mono text-sm bg-black/50 px-2">6'10"</div>
               </div>
            </div>
          </div>
        </ContainerScroll>
      </div>

      {/* Section 3 */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">STANDING SEAM STEEL ROOF:</h3>
          <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-4">THE ELEMENT STEEL ADVANTAGE</h2>
          <p className="text-lg font-bold text-brand-950">Transform your home with steel that performs beautifully!</p>
        </div>
        
        <div className="max-w-3xl mx-auto text-lg text-gray-700 space-y-6">
          <p>
            Standing seam <span className="text-accent-600 font-bold">steel roofing</span> features precision engineering with hidden clip systems that eliminate exposed fasteners and reduce maintenance.
          </p>
          <p className="font-bold text-brand-950">Every Apex Roofing installation includes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Concealed fastener systems—no penetration points</li>
            <li>Custom designer finishes in 50+ colors</li>
            <li>Lifetime paint warranties</li>
            <li>Multiple profiles for any style</li>
          </ul>
          <p>
            You'll receive real-time updates and transparent communication from drone inspection to completion.
          </p>
        </div>
      </section>

      {/* Outlasts Everything */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div></div> {/* Empty left column for layout matching */}
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6 leading-tight">
            METAL ROOFING <br/>
            THAT <span className="text-black">OUTLASTS</span> <br/>
            <span className="text-black">EVERYTHING!</span>
          </h2>
          <p className="text-gray-700 mb-4">
            Traditional asphalt shingles? They are limping toward 15-20 years if you're lucky. Our metal roofing systems are just getting started at 50+ years old. When you calculate replacement costs, emergency repairs, and constant maintenance, metal roofing delivers ROI that makes financial advisors smile.
          </p>
          <p className="text-gray-700">
            Plus, metal roofing supplies have evolved dramatically—today's profiles, colors, and finishes can match any architectural style from historic Toronto charm to modern coastal contemporary.
          </p>
        </div>
      </section>
    </div>
  );
}
