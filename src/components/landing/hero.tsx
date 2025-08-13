import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative w-full pt-20 pb-24 md:pt-28 md:pb-32 lg:pt-32 lg:pb-40 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] z-0"></div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <div className="mb-4">
            <Image
              src="https://i.imgur.com/svs6Mpq.png"
              alt="Pack Gospel Logo"
              width={450}
              height={450}
              className="w-auto h-auto max-w-[350px] md:max-w-[450px]"
              data-ai-hint="logo"
            />
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Ouça Louvores Sem <br />
              Depender da Internet
            </h1>
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-amber-400">+10.000 Músicas Gospel</span> no Seu Celular, <br className="hidden sm:block" />
              A Partir de <span className="text-amber-400">R$10</span>
            </p>
            <p className="max-w-[600px] text-gray-200 md:text-xl mx-auto">
              Acesso imediato ao maior acervo digital de louvores do Brasil.
              Escolha seu plano e desbloqueie agora mesmo.
            </p>
          </div>
          <div className="w-full max-w-md">
            <a href="/#premium-plan">
              <Button
                size="lg"
                className="w-full font-bold text-base md:text-lg py-6 md:py-8 px-6 md:px-10 bg-[#ca8a04] text-white hover:bg-amber-600 shadow-lg transition-all animate-pulse-glow"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 h-6 w-6"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
                Quero Ouvir Agora a Partir de R$10
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
