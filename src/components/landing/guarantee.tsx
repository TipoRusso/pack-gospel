import Image from 'next/image';

export function Guarantee() {
  return (
    <section className="py-12 lg:py-20 bg-white text-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 bg-gray-50 p-8 rounded-2xl border border-gray-200">
          <Image 
            src="https://colecaogospel.netlify.app/selo.png"
            width={150}
            height={150}
            alt="Selo de garantia de 7 dias"
            className="shrink-0"
          />
          <div className="text-center md:text-left max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Sua Compra 100% Segura ou seu Dinheiro de Volta</h2>
            <p className="text-lg text-gray-600">
              Você tem 7 dias para pedir seu dinheiro de volta, sem burocracia. Se não gostar, devolvemos seu dinheiro. O risco é todo nosso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
