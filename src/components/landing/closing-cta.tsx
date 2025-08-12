import { Button } from '@/components/ui/button';
import { Lock, CreditCard, Shield } from 'lucide-react';

export function ClosingCta() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-primary">
          Louvor é alimento para a alma. Desbloqueie agora mesmo o maior acervo de música gospel do país.
        </h2>
        <Button size="lg" className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-accent text-accent-foreground hover:bg-accent/90 mb-8">
          Quero meu Pack Gospel agora
        </Button>
        <div className="flex justify-center items-center gap-4 md:gap-6 text-muted-foreground flex-wrap">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4" />
            <span>Compra Segura</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span>Até 12x no Cartão</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>Privacidade Protegida</span>
          </div>
        </div>
      </div>
    </section>
  );
}
