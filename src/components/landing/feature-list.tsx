import Image from 'next/image';

const features = [
  { icon: <Image src="https://colecaogospel.netlify.app/ico-01.png" width={64} height={64} alt="Musicas" />, text: "+10.000 Músicas Gospel" },
  { icon: <Image src="https://colecaogospel.netlify.app/ico-02.png" width={64} height={64} alt="Devocionais" />, text: "Devocionais e Estudos Bíblicos" },
  { icon: <Image src="https://colecaogospel.netlify.app/ico-03.png" width={64} height={64} alt="Filmes" />, text: "Filmes Cristãos e Documentários" },
  { icon: <Image src="https://colecaogospel.netlify.app/ico-04.png" width={64} height={64} alt="Playbacks" />, text: "Instrumentais e Playbacks" },
];

export function FeatureList() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Adquira o Pack Gospel e tenha acesso a:
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="flex flex-col items-center gap-4 p-0">
                {feature.icon}
                <p className="text-lg font-semibold text-gray-700">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
