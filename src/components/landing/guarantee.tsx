import Image from 'next/image';

export function Guarantee() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 bg-secondary/50 rounded-xl p-8 md:p-12 shadow-2xl">
          <Image 
            src="https://placehold.co/200x200.png"
            width={200}
            height={200}
            alt="30-day guarantee seal"
            data-ai-hint="guarantee seal"
            className="shrink-0"
          />
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black font-headline mb-4">Sua Satisfação ou Seu Dinheiro de Volta</h2>
            <p className="text-xl md:text-2xl font-semibold text-muted-foreground">
              Você Tem 30 Dias Pra Testar — Ou Seu Dinheiro de Volta, Sem Perguntas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
