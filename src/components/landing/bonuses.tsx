import Image from 'next/image';

export function Bonuses() {
  return (
    <section className="py-12 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Dentro do <span className="text-primary">Pack Gospel</span> você recebe:
        </h2>
        <div className="relative max-w-5xl mx-auto mt-12">
          <Image 
            src="https://colecaogospel.netlify.app/pack.png"
            width={1024}
            height={600}
            alt="Bonus items collage"
            className="rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}
