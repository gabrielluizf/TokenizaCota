import { BookOpen, ExternalLink, ShieldAlert, ShieldCheck } from 'lucide-react';
import { TranslatedTimelineItem } from '../domain/eventTranslator';

interface PublicBookTimelineProps {
  items: TranslatedTimelineItem[];
  insideMode: boolean;
  emptyMessage?: string;
}

const BADGE_BY_KIND: Record<TranslatedTimelineItem['kind'], string> = {
  mint: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  transfer_in: 'bg-petrol-light text-petrol border-petrol/20',
  transfer_out: 'bg-slate-100 text-slate-800 border-slate-300',
  burn: 'bg-terracotta-light text-terracotta-dark border-terracotta/30',
  blocked: 'bg-red-50 text-red-800 border-red-200',
};

export function PublicBookTimeline({
  items,
  insideMode,
  emptyMessage = 'Nenhuma movimentação registrada ainda neste recibo.',
}: PublicBookTimelineProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-petrol" aria-hidden="true" />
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
              className="rounded-xl border border-slate-200/90 bg-[#FAF8F5]/60 p-3.5 transition hover:border-petrol/40"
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
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{item.subline}</p>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted tabular-nums">
                  {item.counterpartyShort} · {item.amountFormatted} cotas
                </span>

                {item.explorerUrl && (
                  <a
                    href={item.explorerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-petrol underline decoration-petrol/40 underline-offset-2 hover:text-petrol-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
                  >
                    <span>Ver transação original</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              {insideMode && (
                <div className="mt-2.5 rounded-lg border border-terracotta/25 bg-white p-2.5 font-mono text-[11px] text-slate-700">
                  <p>{item.technicalSummary}</p>
                  <p className="mt-1 break-all text-slate-600">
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
