import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';

const testimonials = [
  { name: "Ana P., SP", text: "Nunca mais fiquei sem meus louvores na viagem! O acesso offline é uma bênção. Recomendo demais!", avatar: "AP" },
  { name: "João C., RJ", text: "A quantidade de músicas é incrível. Encontrei hinos antigos que não achava em lugar nenhum. Valeu cada centavo.", avatar: "JC" },
  { name: "Maria S., MG", text: "Comprei o plano vitalício e foi a melhor decisão. Além das músicas, os devocionais são maravilhosos. Deus abençoe!", avatar: "MS" },
  { name: "Carlos F., BA", text: "Simples, rápido e direto ao ponto. Baixei tudo em minutos e já estou ouvindo. Qualidade excelente!", avatar: "CF" },
];

export function Testimonials() {
  return (
    <section className="py-12 lg:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black font-headline text-center mb-12 text-primary">
          O que nossos irmãos estão dizendo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-background shadow-md">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/30 mb-4" fill="hsl(var(--primary) / 0.1)" />
                <p className="text-muted-foreground italic mb-6">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint="profile picture" />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center bg-accent/90 text-accent-foreground rounded-lg py-4 px-6 max-w-3xl mx-auto">
          <h3 className="text-xl md:text-2xl font-bold">
            MAIS DE 687 PESSOAS JÁ ADQUIRIRAM! SUA VEZ AGORA!
          </h3>
        </div>
      </div>
    </section>
  );
}
