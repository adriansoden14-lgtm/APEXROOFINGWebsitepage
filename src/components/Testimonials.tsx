import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  { 
    name: 'Rob DeMone', 
    date: 'December 23, 2025 via Google', 
    text: 'Professional and thorough. Tim and Dan did what they said they would, when they said they\'d do it...',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
  },
  { 
    name: 'Adam Don.', 
    date: 'December 15, 2025 via Google', 
    text: 'We had Apex Roofing take on a major building envelope replacement. New roof, windows/doors...',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop'
  },
  { 
    name: 'Shirley MacDowall', 
    date: 'October 18, 2025 via Google', 
    text: 'We got the main roof done. Their quote was easy to understand. They took the time to talk with us...',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-brand-800 border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h3 className="text-xl text-gray-400 uppercase tracking-widest mb-2 font-bold">OUR CUSTOMERS</h3>
          <h2 className="text-4xl md:text-5xl font-black text-white">LOVE US.. AND IT SHOWS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-900 p-6 rounded-lg border border-white/10 flex flex-col h-full"
            >
              <div className="flex items-start gap-4 mb-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-white flex items-center gap-2">
                    {review.name}
                    <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center p-0.5">
                      <svg viewBox="0 0 24 24" className="w-full h-full fill-blue-500"><path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" /></svg>
                    </div>
                  </div>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-accent-500 text-accent-500" />
                    ))}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{review.date}</div>
                </div>
              </div>
              <p className="text-sm text-gray-300 flex-grow">"{review.text}"</p>
              <button className="text-accent-500 text-sm font-bold mt-4 text-left hover:underline">Read more</button>
            </motion.div>
          ))}
        </div>
        
        <div className="flex justify-center gap-2 mt-8">
          <div className="w-3 h-3 rounded-full bg-accent-500"></div>
          <div className="w-3 h-3 rounded-full bg-gray-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-600"></div>
          <div className="w-3 h-3 rounded-full bg-gray-600"></div>
        </div>
      </div>
    </section>
  );
}
