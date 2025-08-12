"use client";

import { useEffect, useState } from 'react';
import { AlarmClock } from 'lucide-react';

export function DiscountBanner() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    // Simulating the date from the image for consistency
    const date = new Date(2025, 7, 12);
    const formattedDate = new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="bg-destructive text-destructive-foreground text-center py-2.5 px-4 text-sm md:text-base font-bold flex items-center justify-center gap-2">
      <AlarmClock className="h-5 w-5" />
      <p>Desconto só HOJE nessa página – {currentDate}</p>
    </div>
  );
}
