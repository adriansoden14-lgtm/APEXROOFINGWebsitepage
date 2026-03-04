import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "How long does steel roofing last in the GTA's climate?", a: "Steel roofing is designed to last 50+ years, even in harsh Canadian winters." },
  { q: "Is steel roofing noisy during rainstorms?", a: "No, when properly installed over a solid deck and underlayment, steel roofing is no noisier than asphalt shingles." },
  { q: "Can steel roofing handle heavy snow loads?", a: "Yes, steel roofs shed snow easily and are engineered to withstand heavy snow loads." },
  { q: "What's the investment difference between steel and asphalt?", a: "While the initial cost is higher, steel roofing's 50+ year lifespan and energy savings make it more cost-effective over time compared to replacing asphalt every 15-20 years." }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-black text-brand-950 text-center mb-12">FREQUENTLY ASKED QUESTIONS</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded shadow-sm overflow-hidden">
              <button 
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-brand-950 text-lg">{faq.q}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-gray-500 shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-gray-500 shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 text-gray-700 border-t border-gray-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
