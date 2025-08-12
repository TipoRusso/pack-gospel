import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const premiumFeatures = [
    "+10.000 músicas gospel",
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
    <section className="py-12 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Escolha o plano perfeito para você
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Aproveite a oferta especial e garanta seu acesso vitalício ao maior acervo gospel do país com um pagamento único.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 justify-center">
          
          {/* Plano Essencial */}
          <Card className="shadow-lg flex flex-col justify-between bg-gray-50 border-gray-200 lg:mt-8 lg:mb-8">
            <div>
              <CardHeader>
                <CardTitle className="font-bold text-2xl">Plano 1</CardTitle>
                <div className="text-4xl font-black">
                  R$10
                </div>
                <CardDescription>Pagamento único</CardDescription>
              </CardHeader>
              <CardContent>
                <p>+10.000 Músicas Gospel</p>
                <p className="font-bold mt-2">Acesso por 3 meses</p>
              </CardContent>
            </div>
            <CardFooter className="mt-4">
              <Button size="lg" className="w-full font-bold text-lg py-7 bg-gradient-to-b from-amber-400 to-amber-600 text-black hover:from-amber-500 hover:to-amber-700">
                Quero o Plano 1
              </Button>
            </CardFooter>
          </Card>

          {/* Pack Gospel Premium */}
          <Card className="shadow-2xl border-2 border-primary flex flex-col justify-between relative overflow-hidden bg-gray-50">
            <div className="absolute top-0 -right-1 w-full text-center" aria-hidden="true">
                <div className="bg-primary text-primary-foreground font-bold py-2 shadow-lg">
                    O MAIS VENDIDO
                </div>
            </div>
            <div>
              <CardHeader className="pt-16">
                <CardTitle className="font-bold text-3xl">Pack Gospel Vitalício</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-muted-foreground line-through">De R$97,00</span>
                </div>
                <div className="text-5xl font-black text-slate-800">
                    Por apenas R$27,00
                </div>
                <CardDescription>Pagamento único, acesso para sempre.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {premiumFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                      <span className={feature.includes("VITALÍCIO") ? 'font-bold text-primary' : ''}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </div>
            <CardFooter className="mt-4">
              <Button size="lg" className="w-full font-bold text-lg py-7 bg-gradient-to-b from-amber-400 to-amber-600 text-black hover:from-amber-500 hover:to-amber-700 shadow-[0_8px_30px_hsl(var(--primary)/0.5)] hover:shadow-xl transition-all transform hover:scale-105">
                Quero Acesso Vitalício
              </Button>
            </CardFooter>
          </Card>

          {/* Plano 3 */}
          <Card className="shadow-lg flex flex-col justify-between bg-gray-50 border-gray-200 lg:mt-8 lg:mb-8">
            <div>
              <CardHeader>
                <CardTitle className="font-bold text-2xl">Plano 2</CardTitle>
                <div className="text-4xl font-black">
                  R$17
                </div>
                <CardDescription>Pagamento único</CardDescription>
              </CardHeader>
              <CardContent>
                 <p>+10.000 Músicas Gospel</p>
                <p className="font-bold mt-2">Acesso por 1 ano</p>
              </CardContent>
            </div>
            <CardFooter className="mt-4">
              <Button size="lg" className="w-full font-bold text-lg py-7 bg-gradient-to-b from-amber-400 to-amber-600 text-black hover:from-amber-500 hover:to-amber-700">
                Quero o Plano 2
              </Button>
            </CardFooter>
          </Card>

        </div>
      </div>
    </section>
  );
}
