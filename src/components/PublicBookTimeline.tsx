import { BookOpen, ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';
import { TranslatedTimelineItem } from '../domain/eventTranslator';

interface PublicBookTimelineProps {
  items: TranslatedTimelineItem[];
  insideMode: boolean;
  emptyMessage?: string;
}

const BADGE_BY_KIND: Record<TranslatedTimelineItem['kind'], string> = {
  mint: 'bg-[#EBF3EE] text-[#264634] border-[#355E47]/40',
  transfer_in: 'bg-[#EAE6DC] text-[#2C2924] border-[#2C2924]/25',
  transfer_out: 'bg-[#EAE6DC] text-[#241F1B] border-[#2C2924]/20',
  burn: 'bg-[#F3ECE2] text-[#6E5232] border-[#8A6943]/40',
  blocked: 'bg-[#FBECEB] text-[#7A2922] border-[#9E3A32]/40',
};

export function PublicBookTimeline({
  items,
  insideMode,
  emptyMessage = 'Nenhuma movimentação registrada ainda neste recibo.',
}: PublicBookTimelineProps) {
  return (
    <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2C2924]/15 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#8A6943]" aria-hidden="true" />
          <h3 className="font-display text-base font-extrabold text-ink">
            Livro Público (linha do tempo verificável)
          </h3>
        </div>
        <span className="text-xs font-semibold text-muted tabular-nums">
          {items.length} {items.length === 1 ? 'registro' : 'registros'}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">{emptyMessage}</p>
      ) : (
        <ol className="mt-4 space-y-3" aria-label="Histórico de movimentações da cota">
          {items.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED]/80 p-3.5 transition hover:border-[#8A6943]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${BADGE_BY_KIND[item.kind]}`}
                >
                  {item.kind === 'blocked' ? (
                    <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  )}
                  {item.stampLabel}
                </span>
                <span className="text-xs font-medium text-muted">{item.dateLabel}</span>
              </div>

              <p className="mt-2 text-sm font-bold text-ink">{item.headline}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#47423B]">{item.subline}</p>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted tabular-nums">
                  {item.counterpartyShort} · {item.amountFormatted} cotas
                </span>

                {item.explorerUrl && (
                  <a
                    href={item.explorerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2C2924] underline decoration-[#8A6943] underline-offset-2 hover:text-[#6E5232] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924]"
                  >
                    <span>Ver transação original</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              {insideMode && (
                <div className="mt-2.5 rounded-lg border border-[#8A6943]/30 bg-[#FAF8F3] p-2.5 font-mono text-[11px] text-[#47423B]">
                  <p>{item.technicalSummary}</p>
                  <p className="mt-1 break-all text-muted">
                    Bloco #{item.blockNumber} · Índice #{item.logIndex} · Tx: {item.txHash}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
