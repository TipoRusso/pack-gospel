import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function ClosingCta() {
  return (
    <>
      <section className="relative pt-12 lg:pt-24 pb-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] z-0"></div>
        <div className="container relative z-10 mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto text-white">
            Louvor é alimento para a alma. Desbloqueie agora mesmo o maior acervo de música gospel do país.
          </h2>
          <p className="text-white mb-8">Clique no botão abaixo para garantir seu acesso com desconto:</p>
          <a href="/#premium-plan">
            <Button
              size="lg"
              className="w-full sm:w-auto font-bold text-base md:text-lg py-6 md:py-8 px-8 md:px-10 bg-[#ca8a04] text-white hover:bg-amber-600 shadow-lg transition-all animate-pulse-glow"
            >
              Quero meu Pack Gospel agora
            </Button>
          </a>
        </div>
      </section>
      <div className="bg-[#1e293b] text-white py-8">
        <div className="container mx-auto px-4 text-center text-sm">
          <p className="font-bold">© 2025 Pack Gospel - Todos os direitos reservados</p>
          <p className="text-gray-400 mt-2">Este produto é digital e será entregue imediatamente após a confirmação do pagamento.</p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="#" className="hover:underline">Termos de Uso</Link>
            <Link href="#" className="hover:underline">Política de Privacidade</Link>
            <Link href="/contato" className="hover:underline">Contato</Link>
          </div>
        </div>
      </div>
    </>
  );
}
