import { Music, Smartphone, FolderSync, Gift } from 'lucide-react';

const features = [
  { 
    icon: <Music className="h-8 w-8 text-amber-500" />, 
    title: "+10.000 músicas gospel em MP3",
    description: "Adoradores, pentecostal, raiz, louvor, oração, jovens, culto, meditação - todos os estilos para cada momento espiritual."
  },
  { 
    icon: <Smartphone className="h-8 w-8 text-green-500" />, 
    title: "Funciona até sem internet",
    description: "Ouça no ônibus, no culto, na rua — sem depender de sinal."
  },
  { 
    icon: <FolderSync className="h-8 w-8 text-purple-500" />, 
    title: "Tudo organizado por temas espirituais",
    description: "Louvores para cada momento da sua vida."
  },
  { 
    icon: <Gift className="h-8 w-8 text-yellow-500" />, 
    title: "Bônus espirituais",
    description: "Receba materiais que fortalecem sua fé todo dia."
  },
];

export function FeatureList() {
  return (
    <section className="py-12 lg:py-20 bg-gray-50 text-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-text-gradient-gospel bg-clip-text text-transparent">
          Dentro do Pack Gospel você recebe:
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-6 p-6 bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="flex-shrink-0 bg-gray-100 p-3 rounded-full">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
