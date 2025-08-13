"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    src: "https://i.imgur.com/wqiqRZY.jpeg",
    alt: "Depoimento 1",
  },
  {
    src: "https://i.imgur.com/PjfdHAw.jpeg",
    alt: "Depoimento 2",
  },
  {
    src: "https://i.imgur.com/OJWHNwG.jpeg",
    alt: "Depoimento 3",
  },
  {
    src: "https://i.imgur.com/21350BF.png",
    alt: "Depoimento 4",
  },
  {
    src: "https://i.imgur.com/NJHMFD0.png",
    alt: "Depoimento 5",
  },
  {
    src: "https://i.imgur.com/JCSD7Wv.png",
    alt: "Depoimento 6",
  },
  {
    src: "https://i.imgur.com/RXRFScJ.png",
    alt: "Depoimento 7",
  },
];

export function Testimonials() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  );

  return (
    <section className="relative py-12 lg:py-24 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] z-0"></div>
      <div className="container relative z-10 mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white">
          Veja o que pessoas de todo o Brasil estão dizendo depois de experimentar o Pack Gospel
        </h2>

        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-4xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            loop: true,
          }}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                   <div className="bg-white p-4 rounded-xl shadow-md">
                     <Image
                       src={testimonial.src}
                       alt={testimonial.alt}
                       width={400}
                       height={600}
                       className="w-full rounded-lg"
                     />
                   </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="text-white bg-black/50 hover:bg-black/70 border-white" />
          <CarouselNext className="text-white bg-black/50 hover:bg-black/70 border-white" />
        </Carousel>
      </div>
    </section>
  );
}
