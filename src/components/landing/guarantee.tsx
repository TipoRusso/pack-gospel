import { ShieldCheck } from 'lucide-react';

export function Guarantee() {
  return (
    <section className="py-12 lg:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="bg-primary/90 text-primary-foreground rounded-xl p-8 md:p-12 text-center shadow-2xl">
          <ShieldCheck className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black font-headline mb-4">Sua Satisfação ou Seu Dinheiro de Volta</h2>
          <p className="text-xl md:text-2xl font-semibold text-primary-foreground/80">
            Você Tem 30 Dias Pra Testar — Ou Seu Dinheiro de Volta, Sem Perguntas.
          </p>
        </div>
      </div>
    </section>
  );
}
