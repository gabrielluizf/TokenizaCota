import { motion } from 'framer-motion';
import { Code2, ShieldCheck, ShieldX, Stamp } from 'lucide-react';
import { shortenAddress } from '../domain/eventTranslator';
import { formatBrl, formatQuotaUnits, formatRawUnits, formatUsd } from '../domain/quotaMath';

export type ReceiptStamp = 'AGUARDANDO' | 'EMITIDA' | 'TRANSFERIDA' | 'BARRADA' | 'RESGATADA';

interface LiveReceiptCardProps {
  receiptCode: string;
  ownerName: string;
  ownerAddressShort: string;
  quotasRaw: bigint;
  decimals?: number;
  oraclePriceUsdCents: bigint;
  fxRateCentsPerUsd: bigint;
  stamp: ReceiptStamp;
  sourceLabel: 'Simulação interativa' | 'Lido da Sepolia' | 'Dados de exemplo (Snapshot)';
  insideMode: boolean;
  lastTechnicalLine?: string;
  shakeKey?: number;
}

const STAMP_STYLES: Record<ReceiptStamp, string> = {
  AGUARDANDO: 'border-[#5C5852]/50 bg-[#EAE6DC] text-[#241F1B]',
  EMITIDA: 'border-[#355E47] bg-[#EBF3EE] text-[#264634]',
  TRANSFERIDA: 'border-[#2C2924] bg-[#EAE6DC] text-[#2C2924]',
  BARRADA: 'border-[#9E3A32] bg-[#FBECEB] text-[#7A2922]',
  RESGATADA: 'border-[#8A6943] bg-[#F3ECE2] text-[#6E5232]',
};

export function LiveReceiptCard({
  receiptCode,
  ownerName,
  ownerAddressShort,
  quotasRaw,
  decimals = 6,
  oraclePriceUsdCents,
  fxRateCentsPerUsd,
  stamp,
  sourceLabel,
  insideMode,
  lastTechnicalLine,
  shakeKey = 0,
}: LiveReceiptCardProps) {
  const scale = 10n ** BigInt(decimals);
  const estimatedUsdCents = (quotasRaw * oraclePriceUsdCents) / scale;
  const estimatedBrlCents = (estimatedUsdCents * fxRateCentsPerUsd) / 100n;
  const compactAddress = shortenAddress(ownerAddressShort);

  return (
    <motion.div
      key={shakeKey}
      initial={shakeKey > 0 ? { x: 0 } : false}
      animate={shakeKey > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ duration: 0.42 }}
      className="relative overflow-hidden rounded-2xl border border-[#2C2924]/20 bg-[#FAF8F3] shadow-sm"
      aria-live="polite"
    >
      <div className="receipt-perforated-top h-3 w-full bg-[#2C2924]" aria-hidden="true" />

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-dashed border-[#2C2924]/20 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE6DC] px-2.5 py-0.5 text-xs font-semibold text-[#241F1B]">
              {sourceLabel}
            </span>
            <h3 className="mt-2 font-display text-lg font-extrabold text-ink">
              Recibo Vivo #{receiptCode}
            </h3>
            <p className="text-xs text-muted">Fundo Global Fictício (GDF-DEMO)</p>
          </div>

          <motion.span
            key={stamp}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className={`inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1 font-mono text-xs font-bold tracking-wider ${STAMP_STYLES[stamp]}`}
          >
            {stamp === 'BARRADA' ? (
              <ShieldX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : stamp === 'EMITIDA' || stamp === 'TRANSFERIDA' ? (
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Stamp className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{stamp}</span>
          </motion.span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Titular atual</p>
            <p className="mt-0.5 text-base font-bold text-ink">{ownerName}</p>
            <p className="mt-0.5 truncate font-mono text-xs text-muted" title={ownerAddressShort}>
              {compactAddress}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              Cotas no recibo
            </p>
            <p className="mt-0.5 font-mono text-2xl font-bold text-[#2C2924] tabular-nums">
              {formatQuotaUnits(quotasRaw, decimals, 6)}
            </p>
            <p className="text-xs text-muted tabular-nums">
              Estimativa no preço do dia: {formatUsd(estimatedUsdCents)} ({formatBrl(estimatedBrlCents)})
            </p>
          </div>
        </div>

        {insideMode && (
          <div className="mt-4 rounded-xl border border-[#8A6943]/35 bg-[#F3ECE2] p-3.5 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-[#6E5232]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Ver por dentro (camada técnica opcional)</span>
            </div>
            <p className="mt-1.5 font-mono text-ink tabular-nums">
              Unidades mínimas (decimals={decimals}): {formatRawUnits(quotasRaw)}
            </p>
            <p className="mt-1 break-all font-mono text-[11px] text-muted">
              Carteira: {ownerAddressShort}
            </p>
            <p className="mt-1 text-ink">
              <strong>Por que existem 6 casas?</strong> Cada cota é dividida em 1.000.000 de partes no contrato para evitar erro de centavos.
            </p>
            {lastTechnicalLine && (
              <p className="mt-1.5 break-all font-mono text-[11px] text-muted">
                {lastTechnicalLine}
              </p>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
