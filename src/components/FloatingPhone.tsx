import { Phone } from 'lucide-react';

export function FloatingPhone() {
  return (
    <a 
      href="tel:+1234567890" 
      className="fixed bottom-6 right-6 sm:hidden z-40 w-14 h-14 bg-accent-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(220,38,38,0.5)] animate-bounce"
    >
      <Phone className="w-6 h-6 text-white" />
    </a>
  );
}
