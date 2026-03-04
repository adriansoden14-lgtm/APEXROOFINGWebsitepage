/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceBanner } from './components/ServiceBanner';
import { WelcomeInfo } from './components/WelcomeInfo';
import { Testimonials } from './components/Testimonials';
import { ContentSections } from './components/ContentSections';
import { Financing } from './components/Financing';
import { Warranty } from './components/Warranty';
import { Showcase } from './components/Showcase';
import { TextTestimonials } from './components/TextTestimonials';
import { FAQ } from './components/FAQ';
import { BottomCTA } from './components/BottomCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <ServiceBanner />
        <WelcomeInfo />
        <Testimonials />
        <ContentSections />
        <Financing />
        <Warranty />
        <Showcase />
        <TextTestimonials />
        
        {/* Extra text section from image before FAQ */}
        <section className="py-16 max-w-5xl mx-auto px-4 text-center">
           <h3 className="text-xl text-gray-500 uppercase tracking-widest mb-2 font-bold">ALL STEEL ROOFING SOLUTIONS:</h3>
           <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">FAST, EASY, STRESS-FREE</h2>
           <p className="text-lg text-gray-700 mb-12">Our process eliminates the typical roofing headaches. Here's how we make it simple:</p>
           
           <p className="text-lg text-gray-700 mb-16">Plus, financing options make premium steel roofing accessible today without breaking your budget tomorrow.</p>

           <h2 className="text-4xl md:text-5xl font-black text-brand-950 mb-6">PROTECTING WHAT MATTERS MOST</h2>
           <p className="text-lg text-gray-700 mb-4">Your GTA home faces relentless weather. Your roof needs engineering—installed by steel roof installers who treat every project professionally.</p>
           <p className="text-lg text-gray-700 mb-4">Apex Roofing delivers commercial-grade quality: drone technology, premium warranties, and a stress-free experience.</p>
           <p className="text-lg text-gray-700 font-bold">Call 506-315-1868 or email <span className="text-accent-600">info@apexroofing.ca</span> for your free consultation. Your Roof. Reinvented by Apex Roofing.</p>
        </section>

        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  );
}
