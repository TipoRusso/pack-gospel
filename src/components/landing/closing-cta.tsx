import { Button } from '@/components/ui/button';

export function ClosingCta() {
  return (
    <section className="py-12 lg:py-24 bg-[linear-gradient(135deg,_#000000,_#4a2c0f)] text-white text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto">
          Louvor é alimento para a alma. Desbloqueie agora mesmo o maior acervo de música gospel do país.
        </h2>
        <p className="text-gray-300 mb-8">Clique no botão abaixo para garantir seu acesso com desconto:</p>
        <Button 
          size="lg" 
          className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-gradient-to-b from-amber-400 to-amber-600 text-black hover:from-amber-500 hover:to-amber-700 shadow-[0_8px_30px_hsl(var(--primary)/0.4)] hover:shadow-xl transition-all transform hover:scale-105"
        >
          Quero meu Pack Gospel agora
        </Button>
      </div>
    </section>
  );
}