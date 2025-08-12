import { DiscountBanner } from '@/components/landing/discount-banner';
import { Hero } from '@/components/landing/hero';
import { FeatureBullets } from '@/components/landing/feature-bullets';
import { FeatureList } from '@/components/landing/feature-list';
import { Plans } from '@/components/landing/plans';
import { Testimonials } from '@/components/landing/testimonials';
import { Bonuses } from '@/components/landing/bonuses';
import { Guarantee } from '@/components/landing/guarantee';
import { ClosingCta } from '@/components/landing/closing-cta';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-white text-black">
      <DiscountBanner />
      <main className="flex-1">
        <Hero />
        <section className="py-12 lg:py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="relative shadow-2xl rounded-xl overflow-hidden">
                <Image 
                    src="https://placehold.co/600x400.png"
                    width={600}
                    height={400}
                    alt="Gospel choir singing"
                    className="rounded-xl w-full"
                    data-ai-hint="gospel choir"
                />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-4">
                  "Louvores que tocam a alma. Onde estiver, quando quiser."
                </h2>
                <p className="text-muted-foreground mb-6">
                  Transforme seus momentos de oração, meditação e adoração com o maior acervo de música gospel do Brasil, sempre à mão no seu celular.
                </p>
                <FeatureBullets />
              </div>
            </div>
          </div>
        </section>
        <Bonuses />
        <FeatureList />
        <Testimonials />
        <Plans />
        <Guarantee />
        <ClosingCta />
      </main>
    </div>
  );
}
