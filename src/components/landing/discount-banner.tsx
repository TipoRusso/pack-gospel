import { AlarmClock } from 'lucide-react';

export function DiscountBanner() {
  return (
    <div className="bg-primary text-primary-foreground text-center py-2.5 px-4 text-sm md:text-base font-bold flex items-center justify-center gap-2">
      <AlarmClock className="h-5 w-5" />
      <p>OFERTA EXCLUSIVA: Desconto de 72% só hoje, 12 de agosto.</p>
    </div>
  );
}
