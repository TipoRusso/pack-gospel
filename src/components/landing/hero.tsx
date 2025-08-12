import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative w-full pt-20 pb-24 md:pt-32 md:pb-32 lg:pt-40 lg:pb-48 overflow-hidden">
       <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-black to-black z-0">
        <Image 
          src="https://placehold.co/1920x1080.png"
          alt="Background concert"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="gospel concert"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Ouça Louvores Sem <br />
              Depender da Internet
            </h1>
            <p className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl text-primary">
              +10.000 Músicas <br />
              Gospel no Seu Celular, <br />
              A Partir de R$10
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl mx-auto">
              Acesso imediato ao maior acervo digital de louvores do Brasil.
              Escolha seu plano e desbloqueie agora mesmo.
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button 
              size="lg" 
              className="w-full min-[400px]:w-auto font-bold text-lg py-8 px-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_8px_30px_hsl(var(--primary)/0.5)] hover:shadow-[0_10px_40px_hsl(var(--primary)/0.6)] transition-all transform hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-6 w-6"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
              Quero Ouvir Agora a Partir de R$10
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
