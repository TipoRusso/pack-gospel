import { AlarmClock } from 'lucide-react';

export function DiscountBanner() {
  return (
    <div className="bg-red-600 text-white text-center py-2.5 px-4 text-sm md:text-base font-bold flex items-center justify-center gap-2">
      <AlarmClock className="h-5 w-5" />
      <p>Desconto só HOJE nessa página - 12/08/2025</p>
    </div>
  );
}
