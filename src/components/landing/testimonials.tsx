import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  { name: "Ana P., SP", text: "Nunca mais fiquei sem meus louvores na viagem! O acesso offline é uma bênção. Recomendo demais!", avatar: "AP", avatarHint: "woman portrait" },
  { name: "João C., RJ", text: "A quantidade de músicas é incrível. Encontrei hinos antigos que não achava em lugar nenhum. Valeu cada centavo.", avatar: "JC", avatarHint: "man portrait" },
  { name: "Maria S., MG", text: "Comprei o plano vitalício e foi a melhor decisão. Além das músicas, os devocionais são maravilhosos. Deus abençoe!", avatar: "MS", avatarHint: "woman smiling" },
  { name: "Carlos F., BA", text: "Simples, rápido e direto ao ponto. Baixei tudo em minutos e já estou ouvindo. Qualidade excelente!", avatar: "CF", avatarHint: "man smiling" },
];

export function Testimonials() {
  return (
    <section className="py-12 lg:py-24 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black font-headline text-center mb-12">
          O que nossos <span className="text-primary">irmãos</span> estão dizendo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-secondary/80 border-2 border-secondary shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary">
                    <AvatarImage src={`https://placehold.co/48x48.png`} data-ai-hint={testimonial.avatarHint} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-lg">{testimonial.name}</p>
                    <p className="text-muted-foreground italic mt-2">"{testimonial.text}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center bg-primary text-primary-foreground rounded-lg py-4 px-6 max-w-3xl mx-auto shadow-lg">
          <h3 className="text-xl md:text-2xl font-bold">
            MAIS DE 687 PESSOAS JÁ ADQUIRIRAM! SUA VEZ AGORA!
          </h3>
        </div>
      </div>
    </section>
  );
}
