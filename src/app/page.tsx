import { DiscountBanner } from '@/components/landing/discount-banner';
import { Hero } from '@/components/landing/hero';
import { FeatureBullets } from '@/components/landing/feature-bullets';
import { FeatureList } from '@/components/landing/feature-list';
import { Bonuses } from '@/components/landing/bonuses';
import { Testimonials } from '@/components/landing/testimonials';
import { Plans } from '@/components/landing/plans';
import { Guarantee } from '@/components/landing/guarantee';
import { ClosingCta } from '@/components/landing/closing-cta';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <DiscountBanner />
      <main className="flex-1">
        <Hero />
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary">
              Louvores que tocam a alma. Onde estiver, quando quiser.
            </h2>
          </div>
        </section>
        <FeatureBullets />
        <Separator className="my-8 md:my-12" />
        <FeatureList />
        <Bonuses />
        <Testimonials />
        <Plans />
        <Guarantee />
        <ClosingCta />
      </main>
    </div>
  );
}
