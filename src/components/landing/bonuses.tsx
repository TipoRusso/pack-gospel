import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookMarked, BookUp, BookOpenCheck, Wallpaper } from 'lucide-react';
import Image from 'next/image';

export function Bonuses() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-black font-headline mb-2">Bônus Sagrados</h2>
        <p className="text-lg text-muted-foreground mb-12">Ao garantir seu acesso hoje, você leva também:</p>
        <div className="relative max-w-5xl mx-auto">
          <Image 
            src="https://placehold.co/1024x600.png"
            width={1024}
            height={600}
            alt="Bonus items collage"
            className="rounded-xl shadow-2xl"
            data-ai-hint="bible books collage"
          />
        </div>
      </div>
    </section>
  );
}
