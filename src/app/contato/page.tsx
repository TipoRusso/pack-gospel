import { Mail } from 'lucide-react';
import Link from 'next/link';

export default function ContatoPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-black text-white">
      <div className="relative flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_#2e1f59_2%,_#d3a500_100%)] z-0"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Entre em Contato
          </h1>
          <p className="text-gray-200 md:text-xl mb-8">
            Para dúvidas, suporte ou qualquer outra questão, por favor, envie um e-mail para:
          </p>
          <div className="bg-white/10 p-4 rounded-lg inline-flex items-center gap-3">
            <Mail className="h-6 w-6 text-amber-400" />
            <a href="mailto:inspiradestinos365@gmail.com" className="text-lg md:text-xl font-bold text-amber-400 hover:underline">
              inspiradestinos365@gmail.com
            </a>
          </div>
          <div className="mt-12">
            <Link href="/" className="text-white hover:underline">
              &larr; Voltar para a página inicial
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-[#1e293b] text-white py-8">
        <div className="container mx-auto px-4 text-center text-sm">
          <p className="font-bold">© 2025 Pack Gospel - Todos os direitos reservados</p>
          <p className="text-gray-400 mt-2">Este produto é digital e será entregue imediatamente após a confirmação do pagamento.</p>
          <div className="mt-4 flex justify-center gap-4">
            <Link href="#" className="hover:underline">Termos de Uso</Link>
            <Link href="#" className="hover:underline">Política de Privacidade</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
