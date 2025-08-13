import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  { name: "Ana P., SP", text: "Nunca mais fiquei sem meus louvores na viagem! O acesso offline é uma bênção. Recomendo demais!", avatar: "AP", avatarHint: "woman portrait" },
  { name: "João C., RJ", text: "A quantidade de músicas é incrível. Encontrei hinos antigos que não achava em lugar nenhum. Valeu cada centavo.", avatar: "JC", avatarHint: "man portrait" },
  { name: "Maria S., MG", text: "Comprei o plano vitalício e foi a melhor decisão. Além das músicas, os devocionais são maravilhosos. Deus abençoe!", avatar: "MS", avatarHint: "woman smiling" },
];

export function Testimonials() {
  return (
    <section className="py-12 lg:py-24 bg-[linear-gradient(135deg,_#000000,_#4a2c0f)]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2 text-white">
          O que nossos <span className="text-amber-400">irmãos</span> estão dizendo
        </h2>
        <p className="text-center text-gray-400 mb-12">Veja a opinião de quem já garantiu o acesso ao Pack Gospel.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-gray-800 border-gray-700 shadow-lg text-white">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-14 w-14 border-2 border-amber-400">
                    <AvatarImage src={`https://placehold.co/56x56.png`} data-ai-hint={testimonial.avatarHint} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-lg">{testimonial.name}</p>
                    <div className="flex text-amber-400">
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}