import { CheckCircle2, XCircle } from 'lucide-react';

interface BlockchainBoundaryCardProps {
  embedded?: boolean;
}

export function BlockchainBoundaryCard({ embedded = false }: BlockchainBoundaryCardProps) {
  const content = (
    <>
      {!embedded && (
        <>
          <h3 id="titulo-fronteira-blockchain" className="font-display text-lg font-extrabold text-ink">
            O que o registro na blockchain prova (e o que ele NÃO prova)
          </h3>
          <p className="mt-1 text-sm text-[#47423B]">
            Transparência sem exagero: entender esse limite protege quem está começando.
          </p>
        </>
      )}

      <div className={`${embedded ? '' : 'mt-4 '}grid gap-4 md:grid-cols-2`}>
        <div className="rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] p-4">
          <div className="flex items-center gap-2 font-bold text-[#264634]">
            <CheckCircle2 className="h-4 w-4 text-[#355E47]" aria-hidden="true" />
            <span>Comprovado pelo registro público</span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#241F1B]">
            <li>• Quantas cotas estão na carteira hoje.</li>
            <li>• Data, bloco e quantidade de cada emissão, envio ou resgate.</li>
            <li>• Se uma regra programada no contrato bloqueou uma operação.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#836323]/35 bg-[#F7F1E1] p-4">
          <div className="flex items-center gap-2 font-bold text-[#5E4514]">
            <XCircle className="h-4 w-4 text-[#836323]" aria-hidden="true" />
            <span>Fica fora da blockchain (exige documento/auditoria)</span>
          </div>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#241F1B]">
            <li>• Se o dinheiro em reais realmente caiu na conta bancária.</li>
            <li>• Se os ativos reais do fundo existem e foram auditados.</li>
            <li>• Garantia de lucro: cota tokenizada sobe e cai como qualquer ativo.</li>
          </ul>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return content;
  }

  return (
    <section
      aria-labelledby="titulo-fronteira-blockchain"
      className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6"
    >
      {content}
    </section>
  );
}
