import { Gift, Music, Repeat, Smartphone } from 'lucide-react';

const bonuses = [
  {
    icon: <Music className="h-8 w-8 text-amber-500" />,
    title: "+10.000 músicas gospel em MP3",
    description: "Adoradores, pentecostal, raiz, louvor, oração, jovens, culto, meditação - todos os estilos para cada momento espiritual.",
  },
  {
    icon: <Smartphone className="h-8 w-8 text-green-500" />,
    title: "Funciona até sem internet",
    description: "Ouça no ônibus, no culto, na rua — sem depender de sinal.",
  },
  {
    icon: <Repeat className="h-8 w-8 text-purple-500" />,
    title: "Tudo organizado por temas espirituais",
    description: "Louvores para cada momento da sua vida.",
  },
  {
    icon: <Gift className="h-8 w-8 text-yellow-500" />,
    title: "Bônus espirituais",
    description: "Receba materiais que fortalecem sua fé todo dia.",
  },
];


export function Bonuses() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Dentro do <span className="text-amber-500">Pack Gospel</span> você recebe:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {bonuses.map((bonus) => (
            <div key={bonus.title} className="bg-gray-50 p-6 rounded-xl shadow-md flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="bg-white p-3 rounded-full shadow">
                    {bonus.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{bonus.title}</h3>
                <p className="text-gray-600">{bonus.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
