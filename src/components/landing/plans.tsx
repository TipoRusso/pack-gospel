import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const essentialFeatures = [
    "+10.000 músicas gospel",
    "Acesso por 3 meses",
];

const premiumFeatures = [
    "Tudo do Plano Essencial +",
    "100.000 Músicas Gospel (Arquivo Premium)",
    "5.000 Devocionais e Estudo Bíblico",
    "Filmes Cristãos + Documentários",
    "10TB de Arquivos Musicais",
    "Instrumentais e Playbacks",
    "Atualizações semanais",
    "Enciclopédia Cristã",
    "PDFs Espirituais",
    "Mapas Mentais",
    "Orações",
    "Acesso VITALÍCIO",
];

export function Plans() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black font-headline text-center mb-12">
          Escolha o plano perfeito para você
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch justify-center max-w-5xl mx-auto">
          {/* Plano Essencial */}
          <Card className="shadow-lg flex flex-col justify-between bg-secondary/80 border-2 border-secondary transition-all duration-300 hover:border-primary/50">
            <div>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Plano Essencial</CardTitle>
                <div className="text-4xl font-black">
                  R$10,00
                </div>
                <CardDescription>Pagamento único, acesso por 3 meses.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {essentialFeatures.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </div>
            <CardFooter className="mt-4">
              <Button size="lg" className="w-full font-bold text-lg py-7" variant="outline">
                Quero Testar com Acesso de 3 Meses
              </Button>
            </CardFooter>
          </Card>

          {/* Pack Gospel Premium */}
          <Card className="shadow-2xl border-2 border-primary flex flex-col justify-between relative overflow-hidden bg-secondary/80">
            <div className="absolute top-0 right-0 w-32 h-32" aria-hidden="true">
                <div className="absolute transform rotate-45 bg-primary text-primary-foreground text-center font-bold py-1 right-[-34px] top-[32px] w-[170px]">
                    MAIS POPULAR
                </div>
            </div>
            <div>
              <CardHeader className="pt-8">
                <CardTitle className="font-headline text-3xl">Pack Gospel Premium</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-muted-foreground line-through">De R$97,00</span>
                  <span className="text-5xl font-black text-primary">R$27,00</span>
                </div>
                <CardDescription>Pagamento único, acesso para sempre.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {premiumFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                      <span className={feature.includes("VITALÍCIO") ? 'font-bold text-primary' : ''}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </div>
            <CardFooter className="mt-4">
              <Button size="lg" className="w-full font-bold text-lg py-7 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_8px_30px_hsl(var(--primary)/0.5)] hover:shadow-[0_10px_40px_hsl(var(--primary)/0.6)] transition-all transform hover:scale-105">
                Quero Tudo Ilimitado e Vitalício por R$27
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
