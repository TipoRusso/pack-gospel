import Image from 'next/image';

export function Guarantee() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <Image 
            src="https://colecaogospel.netlify.app/selo.png"
            width={200}
            height={200}
            alt="Selo de garantia de 7 dias"
            className="shrink-0"
          />
          <div className="text-center md:text-left max-w-xl">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Garantia Incondicional de 7 Dias</h2>
            <p className="text-lg text-gray-600">
              Seu acesso é protegido. Se por qualquer motivo você não ficar satisfeito nos primeiros 7 dias, basta nos enviar um e-mail e nós devolveremos 100% do seu dinheiro, sem perguntas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
