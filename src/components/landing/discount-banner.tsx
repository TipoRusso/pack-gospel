"use client";

import { useEffect, useState } from 'react';

export function DiscountBanner() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const date = new Date();
    const formattedDate = new Intl.DateTimeFormat('pt-BR', {
      day: 'numeric',
      month: 'long',
    }).format(date);
    setCurrentDate(formattedDate);
  }, []);

  return (
    <div className="bg-primary text-primary-foreground text-center py-2 px-4 text-sm md:text-base font-semibold">
      <p>🎯 Desconto só HOJE nessa página – {currentDate}</p>
    </div>
  );
}
