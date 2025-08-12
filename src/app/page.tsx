import { DiscountBanner } from '@/components/landing/discount-banner';
import { Hero } from '@/components/landing/hero';
import { RecentPurchase } from '@/components/landing/recent-purchase';
import { FeatureList } from '@/components/landing/feature-list';
import { Plans } from '@/components/landing/plans';
import { Testimonials } from '@/components/landing/testimonials';
import { Bonuses } from '@/components/landing/bonuses';
import { Guarantee } from '@/components/landing/guarantee';
import { ClosingCta } from '@/components/landing/closing-cta';
import { FeatureBullets } from '@/components/landing/feature-bullets';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <DiscountBanner />
      <main className="flex-1">
        <Hero />
        <div className="container mx-auto px-4 -mt-16 md:-mt-24 lg:-mt-32 relative z-10">
            <div className="relative shadow-2xl rounded-xl overflow-hidden">
              <Image 
                  src="https://placehold.co/1200x675.png"
                  width={1200}
                  height={675}
                  alt="Gospel choir singing"
                  className="rounded-xl w-full"
                  data-ai-hint="gospel choir"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <button className="bg-white/20 rounded-full p-4 hover:bg-white/30 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="white" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                  </button>
              </div>
            </div>
            <RecentPurchase />
        </div>
        <FeatureBullets />
        <FeatureList />
        <Plans />
        <Testimonials />
        <Bonuses />
        <Guarantee />
        <ClosingCta />
      </main>
    </div>
  );
}
