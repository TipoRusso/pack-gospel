import { Shield } from 'lucide-react';

export function Guarantee() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full border-4 border-amber-400 flex items-center justify-center">
              <Shield className="h-12 w-12 text-amber-500" />
            </div>
          </div>
          <div className="text-center md:text-left max-w-2xl">
            <h2 className="text-xl md:text-2xl font-bold mb-4 bg-text-gradient-gospel bg-clip-text text-transparent">
              Você Tem 30 Dias Pra Testar — Ou Seu <br /> Dinheiro de Volta, Sem Perguntas
            </h2>
            <p className="text-base text-gray-600 mb-4">
              Se em 1 mês você não estiver transformando seus momentos de oração com esse acervo, devolvemos cada centavo. Sem perguntas. Sem burocracia.
            </p>
            <p className="font-bold text-blue-800">Seu risco é ZERO. Sua bênção está garantida.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
