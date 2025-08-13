import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import Image from 'next/image';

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
    "Acesso vitalício",
];

export function Plans() {
  return (
    <section className="py-12 lg:py-24 bg-gray-100 text-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-center items-stretch max-w-6xl mx-auto">
          
          <Card id="premium-plan" className="flex flex-col justify-between border-4 border-amber-500 bg-white p-0 relative rounded-2xl shadow-[0_0_25px_rgba(202,138,4,0.3)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-400 text-black font-bold py-2 px-4 rounded-full flex items-center gap-2 text-sm whitespace-nowrap">
                <Star className="h-4 w-4 text-white fill-white" />
                MAIS ESCOLHIDO PELOS FIÉIS
            </div>
            <div>
              <CardHeader className="bg-[linear-gradient(135deg,_#d4a500,_#ca8a04)] text-white text-center py-6 rounded-t-lg mt-6">
                <CardTitle className="font-black text-3xl">Pack Gospel Premium</CardTitle>
                <CardDescription className="text-white/90 text-base">Tudo que um Cristão Precisa em Um Só Lugar</CardDescription>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="flex justify-center my-4">
                    <Image src="https://i.imgur.com/nJM7hhX.png" alt="Pack Gospel Premium" width={250} height={250} />
                </div>
                <div className="text-gray-500 line-through">De: R$147,00</div>
                <div className="text-5xl font-black text-[#1e3a8a] my-2">
                    R$27
                </div>
                <div className="font-bold text-green-600">Economize R$120,00</div>

                <ul className="space-y-3 mt-8 text-left text-sm md:text-base">
                  {premiumFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                      <span className={feature.includes("Tudo do Plano Essencial +") || feature.includes("Acesso vitalício") ? 'font-bold' : ''}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </div>
            <CardFooter className="p-6 flex-col gap-4">
              <a href="https://pay.cakto.com.br/acrpt6c_517870" className="w-full">
                <Button size="lg" className="w-full font-bold text-base md:text-xl py-6 md:py-8 bg-[#ca8a04] text-white hover:bg-amber-600 transition-all rounded-lg shadow-lg animate-pulse-glow">
                  Quero Tudo Ilimitado e Vitalício por R$27
                </Button>
              </a>
              <p className='text-xs text-gray-600 text-center'>
                <Check className='inline-block h-4 w-4 mr-1 text-green-600' />
                Mais de 72% dos fiéis escolhem essa experiência completa — pelo acesso vitalício, conteúdo exclusivo e liberdade total de louvor.
              </p>
            </CardFooter>
          </Card>

          <Card className="shadow-lg flex flex-col justify-between bg-white border border-gray-200 p-0 rounded-2xl">
            <div>
              <CardHeader className="bg-gray-700 text-white text-center py-6 rounded-t-lg">
                <CardTitle className="font-bold text-2xl">Plano Essencial</CardTitle>
                <CardDescription className='text-gray-300'>Acesso inicial ao acervo</CardDescription>
              </CardHeader>
              <CardContent className='p-8 text-center'>
                <div className="text-4xl font-black text-gray-800 my-8">
                  R$10,00
                </div>
                <ul className="space-y-4 text-left text-sm md:text-base">
                  <li className="flex items-center gap-3"><Check className="h-6 w-6 text-green-500" /><span>+10.000 músicas gospel</span></li>
                  <li className="flex items-center gap-3"><Check className="h-6 w-6 text-green-500" /><span>Acesso por 3 meses</span></li>
                </ul>
              </CardContent>
            </div>
            <CardFooter className="p-6">
              <a href="https://pay.cakto.com.br/46wez86_517849" className="w-full">
                <Button size="lg" className="w-full font-bold text-base md:text-lg py-7 bg-gray-600 text-white hover:bg-gray-700 transition-all rounded-lg shadow-lg">
                  Quero Testar com Acesso de 3 Meses
                </Button>
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
