import { CheckCircle2, XCircle } from 'lucide-react';

export function BlockchainBoundaryCard() {
  return (
    <section
      aria-labelledby="titulo-fronteira-blockchain"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h3 id="titulo-fronteira-blockchain" className="font-display text-lg font-extrabold text-ink">
        O que o registro na blockchain prova (e o que ele NÃO prova)
      </h3>
      <p className="mt-1 text-sm text-slate-700">
        Transparência sem exagero: entender esse limite protege o investidor iniciante.
      </p>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <div className="flex items-center gap-2 font-bold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>Comprovado pelo registro público</span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800">
            <li>• Quantas cotas estão na carteira hoje (`balanceOf`).</li>
            <li>• Data, bloco e quantidade de cada emissão, envio ou resgate.</li>
            <li>• Se uma regra programada no contrato bloqueou uma operação.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <div className="flex items-center gap-2 font-bold text-amber-950">
            <XCircle className="h-4 w-4 text-amber-700" aria-hidden="true" />
            <span>Fica fora da blockchain (exige documento/auditoria)</span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800">
            <li>• Se o dinheiro em reais realmente caiu na conta bancária.</li>
            <li>• Se os ativos de lastro do fundo existem e foram auditados.</li>
            <li>• Garantia de lucro: cota tokenizada sobe e cai como qualquer ativo.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
