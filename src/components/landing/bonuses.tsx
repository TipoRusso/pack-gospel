import { ArrowDownCircle, Gift } from 'lucide-react';
import Image from 'next/image';

const sacredBonuses = [
  {
    imgSrc: "https://i.imgur.com/D9xrK5l.png",
    alt: "Bônus 1",
    title: "Devocional Diário",
    description: "Fortaleça sua fé com 365 mensagens bíblicas para todos os dias do ano.",
    price: "R$97,00",
  },
  {
    imgSrc: "https://i.imgur.com/4dcmNyV.png",
    alt: "Bônus 2",
    title: "Bíblia em PDF",
    description: "Tenha a Palavra de Deus no seu celular — rápida, prática e offline.",
    price: "R$37,00",
  },
  {
    imgSrc: "https://i.imgur.com/r8TUMFi.png",
    alt: "Bônus 3",
    title: "Guia de Leitura",
    description: "Plano de leitura simples e poderoso para mergulhar nas Escrituras.",
    price: "R$27,00",
  },
  {
    imgSrc: "https://i.imgur.com/ayyqBUo.png",
    alt: "Bônus 4",
    title: "Wallpapers + Caderno",
    description: "Leve a fé para sua tela e registre sua caminhada com Deus todos os dias.",
    price: "R$40,00",
  },
];


export function Bonuses() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-text-gradient-gospel bg-clip-text text-transparent">
            <Gift className="inline-block h-8 w-8 mr-2 text-amber-500" />
            Isso não é tudo! Separamos 4 Bônus Exclusivos inclusos no Pack Gospel
          </h2>
          <p className="text-gray-600 mb-12">
            (vão junto com o Pack Gospel, sem custo extra, ou seja, mais bênçãos para você 🙏)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {sacredBonuses.map((bonus) => (
              <div key={bonus.title} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 h-full">
                <div className="mb-4">
                  <Image
                    src={bonus.imgSrc}
                    alt={bonus.alt}
                    width={200}
                    height={133}
                    className="rounded-lg w-full max-w-[200px]"
                    quality={75}
                  />
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{bonus.title}</h3>
                <p className="text-gray-600 text-sm flex-grow">{bonus.description}</p>
                <div className="mt-4 font-bold text-red-600">
                  <span className="line-through text-gray-500">{bonus.price}</span> HOJE É GRÁTIS!
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] text-white p-6 rounded-lg shadow-lg max-w-lg mx-auto">
            <p className="text-lg font-bold">
              <span className="text-2xl mr-2">🎁</span><span className="text-amber-400">ATENÇÃO:</span> Somente esses bônus já valeriam mais de
            </p>
            <p className="text-4xl font-black text-white my-2 animate-pulse">
              R$201,00
            </p>
            <div className="bg-red-700 text-white font-bold p-4 rounded-lg my-4 text-xl">
              <span className="mr-2">🔥</span>MAS HOJE VOCÊ LEVA TUDO GRÁTIS!<span className="ml-2">🔥</span>
            </div>
            <p className="text-base text-gray-300">
              <span className="text-white">Com o Pack Gospel -</span> <span className="font-bold text-amber-400">SEM CUSTO EXTRA!</span>
            </p>
          </div>
          
          <div className="mt-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold bg-text-gradient-gospel bg-clip-text text-transparent px-4">
              Veja o que pessoas de todo o Brasil estão dizendo depois de experimentar o pack gospel
            </h2>
            <ArrowDownCircle className="h-12 w-12 mx-auto mt-4 text-amber-500 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
