import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookMarked, BookUp, BookOpenCheck, Wallpaper } from 'lucide-react';

const bonuses = [
  { icon: <BookMarked className="h-8 w-8" />, title: "Devocional Diário", description: "Inspire seu dia com reflexões e ensinamentos." },
  { icon: <BookUp className="h-8 w-8" />, title: "Bíblia em PDF", description: "A Palavra de Deus sempre com você, em qualquer dispositivo." },
  { icon: <BookOpenCheck className="h-8 w-8" />, title: "Guia de Leitura", description: "Planos de leitura para aprofundar seu conhecimento." },
  { icon: <Wallpaper className="h-8 w-8" />, title: "Wallpapers + Caderno", description: "Personalize seus dispositivos e anote suas reflexões." },
];

export function Bonuses() {
  return (
    <section className="py-12 lg:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-black font-headline mb-2 text-primary">Bônus Sagrados</h2>
        <p className="text-lg text-muted-foreground mb-12">Ao garantir seu acesso hoje, você leva também:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {bonuses.map((bonus) => (
            <Card key={bonus.title} className="text-left shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4 p-4">
                 <div className="p-3 bg-primary rounded-md text-primary-foreground">
                    {bonus.icon}
                 </div>
                 <CardTitle className="font-headline text-xl">{bonus.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <CardDescription>{bonus.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button size="lg" className="w-full sm:w-auto font-bold text-lg py-8 px-10 bg-accent text-accent-foreground hover:bg-accent/90">
          Quero Receber Meus 4 Bônus Espirituais Agora
        </Button>
      </div>
    </section>
  );
}
