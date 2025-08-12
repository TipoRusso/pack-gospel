import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Music4, Clapperboard, BookOpenText, Mic2 } from 'lucide-react';

const features = [
  { icon: <Music4 className="h-10 w-10 text-primary" />, text: "+10.000 Músicas Gospel" },
  { icon: <BookOpenText className="h-10 w-10 text-primary" />, text: "Devocionais e Estudos Bíblicos" },
  { icon: <Clapperboard className="h-10 w-10 text-primary" />, text: "Filmes Cristãos e Documentários" },
  { icon: <Mic2 className="h-10 w-10 text-primary" />, text: "Instrumentais e Playbacks" },
];

export function FeatureList() {
  return (
    <section className="py-12 lg:py-24 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black font-headline text-center mb-12">
          Dentro do <span className="text-primary">Pack Gospel</span> você recebe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center bg-secondary/80 hover:bg-secondary border-2 border-secondary hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader>
                <div className="mx-auto bg-background rounded-full p-4 w-fit">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold">{feature.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
