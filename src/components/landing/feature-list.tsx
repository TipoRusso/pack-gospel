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
    <section className="py-12 lg:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black font-headline text-center mb-12 text-primary">
          Dentro do Pack Gospel você recebe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300 border-0">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit">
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
