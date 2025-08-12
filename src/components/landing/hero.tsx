import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-24">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-black tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                Ouça Louvores Sem Depender da Internet
              </h1>
              <p className="text-muted-foreground md:text-xl font-bold">
                +10.000 Músicas Gospel no Seu Celular, A Partir de R$10
              </p>
              <p className="max-w-[600px] text-muted-foreground md:text-lg">
                Acesso imediato ao maior acervo digital de louvores do Brasil. Escolha seu plano e desbloqueie agora mesmo.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg" className="w-full min-[400px]:w-auto font-bold text-lg py-8 px-10 bg-accent text-accent-foreground hover:bg-accent/90">
                Quero Ouvir Agora a Partir de R$10
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://placehold.co/400x600.png"
              width={400}
              height={600}
              alt="Mockup de celular com app de música e Bíblia"
              className="mx-auto aspect-[2/3] overflow-hidden rounded-xl object-cover object-center shadow-2xl"
              data-ai-hint="phone music bible"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
