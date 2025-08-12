import { Button } from '@/components/ui/button';
import { Lock, CreditCard, Shield } from 'lucide-react';

export function ClosingCta() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 max-w-3xl mx-auto">
          Louvor é alimento para a alma. Desbloqueie agora mesmo o maior acervo de música gospel do país.
        </h2>
        <Button 
          size="lg" 
          className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_8px_30px_hsl(var(--primary)/0.5)] hover:shadow-[0_10px_40px_hsl(var(--primary)/0.6)] transition-all transform hover:scale-105 mb-8"
        >
          Quero meu Pack Gospel agora
        </Button>
        <div className="flex justify-center items-center gap-4 md:gap-8 text-muted-foreground flex-wrap">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            <span className="font-semibold">Compra Segura</span>
          </div>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            <span className="font-semibold">Até 12x no Cartão</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <span className="font-semibold">Privacidade Protegida</span>
          </div>
        </div>
      </div>
    </section>
  );
}
