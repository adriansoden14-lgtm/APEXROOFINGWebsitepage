import { Globe } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-accent-500 text-white py-2 px-4 text-sm font-bold hidden md:block">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
            <Globe className="w-4 h-4" />
            <span>English | Français</span>
          </div>
        </div>
        <div className="text-center flex-1 tracking-widest uppercase">
          ✦ SERVING IN THE GTA AREA ✦
        </div>
        <div>
          Tel: <a href="tel:5063159467" className="hover:underline">506-315-9467</a>
        </div>
      </div>
    </div>
  );
}
