import { Button } from '@/components/ui/button';

export function ClosingCta() {
  return (
    <section className="relative py-12 lg:py-24 text-center overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] z-0"></div>
      <div className="container relative z-10 mx-auto px-4">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto text-black">
          Louvor é alimento para a alma. Desbloqueie agora mesmo o maior acervo de música gospel do país.
        </h2>
        <p className="text-gray-800 mb-8">Clique no botão abaixo para garantir seu acesso com desconto:</p>
        <Button 
          size="lg" 
          className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-amber-500 text-white hover:bg-amber-600 shadow-lg transition-all animate-pulse-glow"
        >
          Quero meu Pack Gospel agora
        </Button>
      </div>
    </section>
  );
}
