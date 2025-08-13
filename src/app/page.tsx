import { DiscountBanner } from '@/components/landing/discount-banner';
import { Hero } from '@/components/landing/hero';
import { FeatureBullets } from '@/components/landing/feature-bullets';
import { Plans } from '@/components/landing/plans';
import { Bonuses } from '@/components/landing/bonuses';
import { Guarantee } from '@/components/landing/guarantee';
import { ClosingCta } from '@/components/landing/closing-cta';
import Image from 'next/image';
import { FeatureList } from '@/components/landing/feature-list';
import { Testimonials } from '@/components/landing/testimonials';
import { ArrowDownCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-black text-white overflow-x-hidden">
      <DiscountBanner />
      <main className="flex-1">
        <Hero />
        <section className="py-12 lg:py-20 bg-white text-black">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="relative shadow-2xl rounded-xl overflow-hidden">
                <Image
                  src="https://colecaogospel.netlify.app/video.png"
                  width={600}
                  height={400}
                  alt="Gospel choir singing"
                  className="rounded-xl w-full"
                  data-ai-hint="gospel choir video"
                />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-bold mb-6 bg-text-gradient-gospel bg-clip-text text-transparent">
                  "Louvores que tocam a alma. Onde estiver, quando quiser."
                </h2>
                <p className="text-gray-600 mb-6">
                  Transforme seus momentos de oração, meditação e adoração com o
                  maior acervo de música gospel do Brasil, sempre à mão no seu
                  celular.
                </p>
                <FeatureBullets />
              </div>
            </div>
          </div>
        </section>
        <FeatureList />
        <Bonuses />
        <Testimonials />
        <section className="py-12 bg-white text-black text-center">
          <div className="container mx-auto px-4">
            <ArrowDownCircle className="h-12 w-12 mx-auto text-amber-500 animate-bounce" />
            <h2 className="text-2xl md:text-3xl font-bold mt-4 px-4">
              Essa é sua única chance de ter acesso ao{' '}
              <span className="bg-text-gradient-gospel bg-clip-text text-transparent">
                Pack Gospel
              </span>
            </h2>
          </div>
        </section>
        <Plans />
        <Guarantee />
        <ClosingCta />
      </main>
    </div>
  );
}
