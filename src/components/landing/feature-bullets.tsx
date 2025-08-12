import { CheckCircle2 } from 'lucide-react';

export function FeatureBullets() {
  return (
      <div className="space-y-3 text-left">
          <div className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-amber-500 shrink-0" />
              <span className="font-semibold text-gray-700">Acesso imediato após a compra</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-amber-500 shrink-0" />
              <span className="font-semibold text-gray-700">Sem mensalidades ou taxas extras</span>
          </div>
      </div>
  );
}
