import { DiscountBanner } from '@/components/landing/discount-banner';
import { Hero } from '@/components/landing/hero';
import { RecentPurchase } from '@/components/landing/recent-purchase';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <DiscountBanner />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 -mt-16 md:-mt-24 relative z-10">
            <Image 
                src="https://placehold.co/1200x600.png"
                width={1200}
                height={600}
                alt="Gospel choir singing"
                className="rounded-xl shadow-2xl"
                data-ai-hint="gospel choir"
            />
            <RecentPurchase />
        </div>
        {/* Placeholder for the rest of the content */}
        <div className="py-24"></div>
      </main>
    </div>
  );
}
