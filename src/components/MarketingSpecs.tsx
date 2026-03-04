import { Code, Search, Palette } from 'lucide-react';

export function MarketingSpecs() {
  return (
    <section className="py-16 bg-brand-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-900 rounded-2xl p-8 border border-white/10">
          <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
            <Code className="w-6 h-6 text-slate-400" />
            <h2 className="text-2xl font-bold text-slate-200">Developer & Marketing Specs</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-5 h-5 text-accent-500" />
                <h3 className="text-lg font-bold">SEO Configuration</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Meta Title</div>
                  <div className="bg-brand-950 p-3 rounded-lg border border-white/5 font-mono text-sm text-slate-300">
                    Apex Roofing | 24/7 Emergency Roof Repair & Replacement
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Meta Description</div>
                  <div className="bg-brand-950 p-3 rounded-lg border border-white/5 font-mono text-sm text-slate-300">
                    Trusted local roofing contractors offering 24/7 emergency leak repair, full roof replacements, and free estimates. Licensed, insured, and 5-star rated.
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-500 mb-1">Target Local Keywords</div>
                  <div className="flex flex-wrap gap-2">
                    {['Emergency roof repair near me', 'Local roofing contractors', 'Roof replacement cost', 'Leaking roof repair', 'Best roofing company'].map(kw => (
                      <span key={kw} className="bg-brand-950 border border-white/10 px-3 py-1 rounded-md text-sm text-slate-300">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-5 h-5 text-accent-500" />
                <h3 className="text-lg font-bold">Color Palette</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-brand-950 p-4 rounded-xl border border-white/5">
                  <div className="w-full h-12 bg-[#0F172A] rounded-lg mb-3 border border-white/10"></div>
                  <div className="text-sm font-bold">Primary</div>
                  <div className="text-xs text-slate-500 font-mono">#0F172A</div>
                </div>
                <div className="bg-brand-950 p-4 rounded-xl border border-white/5">
                  <div className="w-full h-12 bg-[#1E293B] rounded-lg mb-3 border border-white/10"></div>
                  <div className="text-sm font-bold">Secondary</div>
                  <div className="text-xs text-slate-500 font-mono">#1E293B</div>
                </div>
                <div className="bg-brand-950 p-4 rounded-xl border border-white/5">
                  <div className="w-full h-12 bg-[#DC2626] rounded-lg mb-3 border border-white/10"></div>
                  <div className="text-sm font-bold">Accent</div>
                  <div className="text-xs text-slate-500 font-mono">#DC2626</div>
                </div>
                <div className="bg-brand-950 p-4 rounded-xl border border-white/5">
                  <div className="w-full h-12 bg-[#020617] rounded-lg mb-3 border border-white/10"></div>
                  <div className="text-sm font-bold">Background</div>
                  <div className="text-xs text-slate-500 font-mono">#020617</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
