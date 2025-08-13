import { Button } from '@/components/ui/button';
import { ArrowDownCircle } from 'lucide-react';
import Image from 'next/image';

const sacredBonuses = [
  {
    imgSrc: "https://i.imgur.com/D9xrK5l.png",
    alt: "Bônus 1",
    title: "Devocional Diário",
    description: "Fortaleça sua fé com 365 mensagens bíblicas para todos os dias do ano.",
  },
  {
    imgSrc: "https://i.imgur.com/4dcmNyV.png",
    alt: "Bônus 2",
    title: "Bíblia em PDF",
    description: "Tenha a Palavra de Deus no seu celular — rápida, prática e offline.",
  },
  {
    imgSrc: "https://i.imgur.com/r8TUMFi.png",
    alt: "Bônus 3",
    title: "Guia de Leitura",
    description: "Plano de leitura simples e poderoso para mergulhar nas Escrituras.",
  },
  {
    imgSrc: "https://i.imgur.com/ayyqBUo.png",
    alt: "Bônus 4",
    title: "Wallpapers + Caderno",
    description: "Leve a fé para sua tela e registre sua caminhada com Deus todos os dias.",
  },
];


export function Bonuses() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#fff8e6] p-6 mb-12 rounded-lg shadow-sm border border-yellow-200">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
              <span className="mr-2">🎁</span>
              <span className="bg-text-gradient-gospel bg-clip-text text-transparent">
                BÔNUS SAGRADOS DISPONÍVEIS POR TEMPO LIMITADO
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-800 text-center mb-6">
              4 Presentes Espirituais que vão abençoar sua fé, te guiar na Palavra e fortalecer sua comunhão com Deus.
            </p>
          </div>

          <div className="bg-[#ffeded] text-[#cc0000] py-4 px-6 text-center rounded-lg mb-8">
            <p className="font-bold text-sm md:text-base">
              🔥 Oferta Exclusiva: Bônus disponíveis só enquanto esta página estiver ativa!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sacredBonuses.map((bonus) => (
              <div key={bonus.title} className="flex flex-col items-center">
                <Image
                  src={bonus.imgSrc}
                  alt={bonus.alt}
                  width={360}
                  height={240}
                  className="rounded-lg shadow-lg w-full max-w-[360px] hover:shadow-xl transition-shadow duration-300"
                />
                <div className="mt-6 text-center">
                  <h3 className="font-bold text-lg">{bonus.title}</h3>
                  <p className="text-gray-600">{bonus.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" className="bg-[#ca8a04] hover:bg-amber-600 text-white font-bold py-4 px-6 md:px-8 h-auto rounded-full shadow-lg transition-all animate-pulse-glow text-base md:text-lg">
              🎁 Quero Receber Meus 4 Bônus Espirituais Agora
            </Button>
            <p className="text-xl md:text-2xl font-bold mt-8 bg-text-gradient-gospel bg-clip-text text-transparent px-4">
              Veja o que pessoas de todo o Brasil estão dizendo depois de experimentar o pack gospel
            </p>
            <ArrowDownCircle className="h-12 w-12 mx-auto mt-4 text-amber-500 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
