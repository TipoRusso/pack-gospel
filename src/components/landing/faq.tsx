import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqItems = [
  {
    question: "Como vou receber o acesso?",
    answer: "O acesso ao Pack Gospel é enviado imediatamente para o seu e-mail após a confirmação do pagamento. Você receberá um link para acessar todo o material e poderá salvar no seu celular, computador ou tablet.",
  },
  {
    question: "Tem suporte ensinando a utilizar?",
    answer: "Sim! Junto com o material, você receberá um guia passo a passo, simples e direto, mostrando como baixar e organizar os louvores no seu dispositivo. Se ainda tiver dúvidas, nossa equipe de suporte está à disposição para ajudar.",
  },
  {
    question: "Em quanto tempo vou receber o material?",
    answer: "A liberação é imediata após a confirmação do pagamento. Se pagar com PIX ou cartão de crédito, você recebe em menos de 1 minuto. Pagamentos por boleto podem levar até 48 horas para compensar.",
  },
  {
    question: "Por quanto tempo terei acesso aos materiais?",
    answer: "O acesso varia conforme o plano escolhido. O Plano Essencial oferece 3 meses de acesso. Já o Plano Premium oferece acesso vitalício, ou seja, para sempre, incluindo todas as futuras atualizações sem custo adicional.",
  },
];

export function Faq() {
  return (
    <section className="py-12 lg:py-20 bg-gray-50 text-black">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-text-gradient-gospel bg-clip-text text-transparent">
            <HelpCircle className="inline-block h-8 w-8 mr-2" />
            Ainda restam dúvidas?
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index + 1}`}>
                <AccordionTrigger className="text-left font-bold text-lg hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
