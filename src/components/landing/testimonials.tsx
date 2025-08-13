import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';

const testimonialImages = [
  {
    src: 'https://i.imgur.com/wqiqRZY.jpeg',
    alt: 'Depoimento 1',
    aiHint: 'testimonial screenshot',
  },
  {
    src: 'https://i.imgur.com/L1Z02y0.jpeg',
    alt: 'Depoimento 2',
    aiHint: 'testimonial screenshot',
  },
  {
    src: 'https://i.imgur.com/xOAbZt4.jpeg',
    alt: 'Depoimento 3',
    aiHint: 'testimonial screenshot',
  },
  {
    src: 'https://i.imgur.com/hK3kP2d.jpeg',
    alt: 'Depoimento 4',
    aiHint: 'testimonial screenshot',
  },
  {
    src: 'https://i.imgur.com/mC0xY0E.jpeg',
    alt: 'Depoimento 5',
    aiHint: 'testimonial screenshot',
  },
  {
    src: 'https://i.imgur.com/vB5nL9r.jpeg',
    alt: 'Depoimento 6',
    aiHint: 'testimonial screenshot',
  },
];

export function Testimonials() {
  return (
    <section className="py-12 lg:py-24 bg-[linear-gradient(135deg,_#000000,_#4a2c0f)] text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          O que nossos <span className="text-amber-400">irmãos</span> estão
          dizendo
        </h2>
        <p className="text-center text-gray-400 mb-12">
          Veja a opinião de quem já garantiu o acesso ao Pack Gospel.
        </p>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonialImages.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card className="bg-white border-gray-200 shadow-md">
                    <CardContent className="flex aspect-[9/16] items-center justify-center p-2 md:p-4">
                      <Image
                        src={testimonial.src}
                        alt={testimonial.alt}
                        width={400}
                        height={711}
                        className="rounded-lg object-cover w-full h-full"
                        data-ai-hint={testimonial.aiHint}
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-white bg-gray-800/50 hover:bg-gray-700/80 border-gray-600 left-[-50px] md:left-[-60px]" />
          <CarouselNext className="text-white bg-gray-800/50 hover:bg-gray-700/80 border-gray-600 right-[-50px] md:right-[-60px]" />
        </Carousel>
      </div>
    </section>
  );
}
