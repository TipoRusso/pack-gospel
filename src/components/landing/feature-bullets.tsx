import { CheckCircle2, ShieldOff } from 'lucide-react';

export function FeatureBullets() {
  return (
    <section className="pt-8 pb-4 lg:pt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-lg">
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
            <CheckCircle2 className="h-8 w-8 text-primary shrink-0" />
            <span className="font-semibold">Acesso imediato após a compra</span>
          </div>
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
            <ShieldOff className="h-8 w-8 text-primary shrink-0" />
            <span className="font-semibold">Sem mensalidades ou taxas extras</span>
          </div>
        </div>
      </div>
    </section>
  );
}
