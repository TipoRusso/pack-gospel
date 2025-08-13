import { Button } from '@/components/ui/button';
import { Headphones, Lock } from 'lucide-react';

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
          <Button
            size="lg"
            className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-amber-500 text-white hover:bg-amber-600 shadow-lg transition-all animate-pulse-glow"
          >
            Quero meu Pack Gospel agora
          </Button>
          <div className="mt-8 inline-block bg-white/90 text-blue-900 rounded-lg p-4 shadow-md">
            <div className="flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                <span className="font-semibold">Compra 100% segura</span>
              </div>
              <span className="text-gray-400">|</span>
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5" />
                <span className="font-semibold">Suporte dedicado</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-[#1e293b] text-white py-8">
        <div className="container mx-auto px-4 text-center text-sm">
          <p className="font-bold">© 2025 Pack Gospel - Todos os direitos reservados</p>
          <p className="text-gray-400 mt-2">Este produto é digital e será entregue imediatamente após a confirmação do pagamento.</p>
          <div className="mt-4 flex justify-center gap-4">
            <a href="#" className="hover:underline">Termos de Uso</a>
            <a href="#" className="hover:underline">Política de Privacidade</a>
            <a href="#" className="hover:underline">Contato</a>
          </div>
        </div>
      </div>
    </>
  );
}
