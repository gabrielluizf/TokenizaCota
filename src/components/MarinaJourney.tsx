import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  RefreshCw,
  Send,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  DEFAULT_PARAMS,
  QUOTA_SCALE,
  brlToCents,
  calculateIssuance,
  calculateRedemption,
  formatBrl,
  formatQuotaUnits,
  formatUsd,
  validateBrlAmountCents,
} from '../domain/quotaMath';
import { sanitizeNumericString } from '../domain/validators';
import {
  ChainEvent,
  TranslatedTimelineItem,
  ZERO_ADDRESS,
  translateEvent,
} from '../domain/eventTranslator';
import { GLOSSARY_ONE_LINERS, ORACLE_SCENARIOS } from '../domain/mockData';
import { Accordion } from './Accordion';
import { TermTooltip } from './TermTooltip';
import { LiveReceiptCard, ReceiptStamp } from './LiveReceiptCard';
import { PublicBookTimeline } from './PublicBookTimeline';
import { LinaTip } from './LinaTip';

interface MarinaJourneyProps {
  insideMode: boolean;
  onGoToVerify: () => void;
}

const MARINA_ADDR = '0x1111000000000000000000000000000000000101';
const LUCAS_ADDR = '0x2222000000000000000000000000000000000102';
const CARLOS_ADDR = '0x3333000000000000000000000000000000000103';

type JourneyStep = 1 | 2 | 3 | 4;
type BlockRuleChoice = 'kyc_pending' | 'jurisdiction' | 'insufficient_balance';

export function MarinaJourney({ insideMode, onGoToVerify }: MarinaJourneyProps) {
  const [step, setStep] = useState<JourneyStep>(1);
  const [amountInput, setAmountInput] = useState<string>('5000');
  const [transferCotasInput, setTransferCotasInput] = useState<string>('30');
  const [blockRule, setBlockRule] = useState<BlockRuleChoice>('kyc_pending');
  const [oracleId, setOracleId] = useState<'up' | 'flat' | 'down'>('up');

  const [marinaQuotas, setMarinaQuotas] = useState<bigint>(0n);
  const [lucasQuotas, setLucasQuotas] = useState<bigint>(0n);
  const [investedBrlCents, setInvestedBrlCents] = useState<bigint>(0n);
  const [redeemedBrlCents, setRedeemedBrlCents] = useState<bigint | null>(null);
  const [stamp, setStamp] = useState<ReceiptStamp>('AGUARDANDO');
  const [shakeKey, setShakeKey] = useState<number>(0);
  const [blockMessage, setBlockMessage] = useState<string | null>(null);
  const [events, setEvents] = useState<ChainEvent[]>([]);
  const [lastTechLine, setLastTechLine] = useState<string | undefined>(undefined);

  const numericBrl = Number(amountInput.replace(',', '.'));
  const brlCents = brlToCents(numericBrl);
  const brlValidationError = validateBrlAmountCents(brlCents);
  const issuancePreview = useMemo(
    () => calculateIssuance(brlValidationError ? 0n : brlCents, DEFAULT_PARAMS),
    [brlCents, brlValidationError],
  );

  const selectedOracle = useMemo(
    () => ORACLE_SCENARIOS.find((s) => s.id === oracleId) ?? ORACLE_SCENARIOS[0],
    [oracleId],
  );

  const parsedTransferQuotasRaw = useMemo(() => {
    const val = Number(transferCotasInput.replace(',', '.'));
    if (!Number.isFinite(val) || val <= 0) return 0n;
    return BigInt(Math.round(val * Number(QUOTA_SCALE)));
  }, [transferCotasInput]);

  const transferValidationError = useMemo(() => {
    if (marinaQuotas === 0n) return 'Emita as cotas no Passo 1 antes de transferir.';
    if (parsedTransferQuotasRaw <= 0n) return 'Digite uma quantidade maior que zero.';
    if (parsedTransferQuotasRaw >= marinaQuotas) {
      return 'Deixe pelo menos uma pequena fração com a Marina para testar o resgate no Passo 4.';
    }
    return null;
  }, [marinaQuotas, parsedTransferQuotasRaw]);

  const proportionalEntryCost = useMemo(() => {
    const totalIssued = issuancePreview.quotasRaw > 0n ? issuancePreview.quotasRaw : 1n;
    if (investedBrlCents === 0n || marinaQuotas === 0n) return 0n;
    return (investedBrlCents * marinaQuotas) / totalIssued;
  }, [investedBrlCents, marinaQuotas, issuancePreview.quotasRaw]);

  const redemptionPreview = useMemo(
    () =>
      calculateRedemption(
        marinaQuotas,
        selectedOracle.priceUsdCents,
        DEFAULT_PARAMS.fxRateCentsPerUsd,
        DEFAULT_PARAMS.exitFeeBrlCents,
        proportionalEntryCost,
      ),
    [marinaQuotas, selectedOracle.priceUsdCents, proportionalEntryCost],
  );

  const timelineItems: TranslatedTimelineItem[] = useMemo(
    () =>
      events
        .map((ev) => translateEvent(ev, MARINA_ADDR, 6, 'cota', 'cotas'))
        .reverse(),
    [events],
  );

  function appendEvent(ev: Omit<ChainEvent, 'id' | 'txHash' | 'blockNumber' | 'transactionIndex' | 'logIndex'>) {
    const nextIdx = events.length + 1;
    const fullEvent: ChainEvent = {
      ...ev,
      id: `sim:${nextIdx}`,
      txHash: `Simulação local #${nextIdx} (sem envio à blockchain)`,
      blockNumber: BigInt(7100000 + nextIdx * 11),
      transactionIndex: 0,
      logIndex: nextIdx,
      timestampSec: Math.floor(Date.now() / 1000) + nextIdx * 60,
    };
    setEvents((prev) => [...prev, fullEvent]);
    const translated = translateEvent(fullEvent, MARINA_ADDR, 6, 'cota', 'cotas');
    setLastTechLine(translated.technicalSummary);
  }

  function handleEmit() {
    if (brlValidationError) return;
    setMarinaQuotas(issuancePreview.quotasRaw);
    setLucasQuotas(0n);
    setInvestedBrlCents(issuancePreview.grossBrlCents);
    setRedeemedBrlCents(null);
    setBlockMessage(null);
    setStamp('EMITIDA');
    setEvents([]);
    const nextEvent: ChainEvent = {
      id: 'sim:1',
      txHash: 'Simulação local #1 (sem envio à blockchain)',
      blockNumber: 7100011n,
      transactionIndex: 0,
      logIndex: 1,
      timestampSec: Math.floor(Date.now() / 1000),
      from: ZERO_ADDRESS,
      to: MARINA_ADDR,
      amountRaw: issuancePreview.quotasRaw,
      eventName: 'Transfer',
    };
    setEvents([nextEvent]);
    setLastTechLine(translateEvent(nextEvent, MARINA_ADDR, 6).technicalSummary);
    setStep(2);
  }

  function handleTransferToLucas() {
    if (transferValidationError) return;
    const nextMarina = marinaQuotas - parsedTransferQuotasRaw;
    setMarinaQuotas(nextMarina);
    setLucasQuotas((prev) => prev + parsedTransferQuotasRaw);
    setStamp('TRANSFERIDA');
    setBlockMessage(null);
    appendEvent({
      from: MARINA_ADDR,
      to: LUCAS_ADDR,
      amountRaw: parsedTransferQuotasRaw,
      eventName: 'Transfer',
    });
    setStep(3);
  }

  function handleTryBlockedTransfer() {
    const reasonCode =
      blockRule === 'kyc_pending'
        ? 'RECIPIENT_KYC_PENDING'
        : blockRule === 'jurisdiction'
          ? 'JURISDICTION_BLOCKED'
          : 'INSUFFICIENT_BALANCE';

    const attemptedAmount =
      blockRule === 'insufficient_balance' ? marinaQuotas + 10_000_000n : 10_000_000n;

    setStamp('BARRADA');
    setShakeKey((k) => k + 1);
    setBlockMessage(
      blockRule === 'kyc_pending'
        ? 'Esta transferência não passou porque Carlos ainda não concluiu a verificação de cadastro. Nenhuma cota saiu da carteira da Marina.'
        : blockRule === 'jurisdiction'
          ? 'Esta transferência não passou porque a carteira de destino tem restrição de jurisdição nesta regra fictícia.'
          : 'Esta transferência não passou porque o valor pedido é maior que o saldo disponível da Marina.',
    );

    appendEvent({
      from: MARINA_ADDR,
      to: CARLOS_ADDR,
      amountRaw: attemptedAmount,
      eventName: 'TransferBlocked',
      reasonCode,
    });
  }

  function handleRedeem() {
    if (marinaQuotas <= 0n) return;
    const redeemedAmount = marinaQuotas;
    const finalBrl = redemptionPreview.netBrlCents;
    setRedeemedBrlCents(finalBrl);
    setMarinaQuotas(0n);
    setStamp('RESGATADA');
    setBlockMessage(null);
    appendEvent({
      from: MARINA_ADDR,
      to: ZERO_ADDRESS,
      amountRaw: redeemedAmount,
      eventName: 'Transfer',
    });
  }

  function handleReset() {
    setStep(1);
    setAmountInput('5000');
    setTransferCotasInput('30');
    setBlockRule('kyc_pending');
    setOracleId('up');
    setMarinaQuotas(0n);
    setLucasQuotas(0n);
    setInvestedBrlCents(0n);
    setRedeemedBrlCents(null);
    setStamp('AGUARDANDO');
    setBlockMessage(null);
    setEvents([]);
    setLastTechLine(undefined);
  }

  const totalFeesBrl =
    issuancePreview.iofBrlCents + issuancePreview.spreadBrlCents + issuancePreview.fixedFeeBrlCents;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-light px-3 py-1 text-xs font-bold text-petrol">
            Simulação guiada · Passo {step} de 4
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Simule na prática com a Marina
          </h1>
          <p className="mt-1 text-sm text-[#47423B]">
            Um passo por vez para ver a cota nascer, mudar de mão, ser protegida e voltar em reais.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2C2924]/20 bg-[#FAF8F3] px-3.5 py-2 text-xs font-bold text-ink hover:border-[#8A6943] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reiniciar</span>
        </button>
      </div>

      {/* Stepper em 4 etapas */}
      <ol className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Etapas do ciclo da cota">
        {[
          { n: 1 as JourneyStep, title: '1. Nasce' },
          { n: 2 as JourneyStep, title: '2. Muda de mão' },
          { n: 3 as JourneyStep, title: '3. Regra que barra' },
          { n: 4 as JourneyStep, title: '4. É resgatada' },
        ].map((item) => {
          const active = step === item.n;
          const unlocked = item.n === 1 || events.length > 0;
          return (
            <li key={item.n}>
              <button
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && setStep(item.n)}
                className={`w-full rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] sm:text-sm ${
                  active
                    ? 'border-[#2C2924] bg-[#2C2924] text-[#F2EFE7] shadow-sm'
                    : unlocked
                      ? 'border-[#2C2924]/20 bg-[#FAF8F3] text-ink hover:border-[#8A6943]'
                      : 'cursor-not-allowed border-[#2C2924]/10 bg-[#EAE6DC]/60 text-muted/70'
                }`}
              >
                {item.title}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Coluna Esquerda: apenas a etapa atual */}
        <div className="space-y-5 lg:col-span-6">
          {step === 1 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 1 · Nasce
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina envia reais para criar seu recibo
              </h2>
              <p className="mt-1.5 text-sm text-[#47423B]">
                Escolha o valor fictício. Depois das taxas, cada US$ 10,00 viram 1 cota no recibo.
              </p>

              <div className="mt-4">
                <label htmlFor="brl-input" className="block text-xs font-bold text-ink">
                  Valor em reais (R$ 100 a R$ 50.000)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    id="brl-input"
                    type="text"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={(e) => setAmountInput(sanitizeNumericString(e.target.value))}
                    className="w-40 rounded-xl border border-[#2C2924]/25 bg-white px-3.5 py-2.5 font-mono text-base font-bold text-ink tabular-nums focus:border-[#2C2924] focus:outline-none focus:ring-2 focus:ring-[#2C2924]/20"
                  />
                  {[500, 5000, 15000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAmountInput(String(preset))}
                      className="rounded-lg border border-[#2C2924]/20 bg-[#F4F2ED] px-2.5 py-1.5 font-mono text-xs font-semibold text-ink hover:border-[#8A6943]"
                    >
                      R$ {preset.toLocaleString('pt-BR')}
                    </button>
                  ))}
                </div>
                {brlValidationError && (
                  <p className="mt-2 text-xs font-semibold text-[#9E3A32]" role="alert">
                    {brlValidationError}
                  </p>
                )}
              </div>

              {!brlValidationError && (
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-4 tabular-nums">
                    <div className="flex items-center justify-between text-xs text-muted">
                      <span>Taxas fictícias descontadas antes</span>
                      <span className="font-mono">-{formatBrl(totalFeesBrl)}</span>
                    </div>
                    <div className="mt-2 flex items-baseline justify-between border-t border-[#2C2924]/10 pt-2">
                      <span className="text-sm font-bold text-ink">Cotas que vão nascer</span>
                      <strong className="font-mono text-lg text-[#264634]">
                        {formatQuotaUnits(issuancePreview.quotasRaw)} cotas
                      </strong>
                    </div>
                  </div>

                  <Accordion
                    title="Ver detalhamento de taxas e câmbio"
                    subtitle="IOF, spread, tarifa fixa e conversão em dólar"
                  >
                    <div className="space-y-2 text-xs tabular-nums">
                      <div className="flex justify-between">
                        <span className="text-[#47423B]">Valor enviado</span>
                        <strong className="font-mono">{formatBrl(issuancePreview.grossBrlCents)}</strong>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>
                          (-) <TermTooltip termKey="iof">IOF fictício</TermTooltip> (0,38%)
                        </span>
                        <span className="font-mono">-{formatBrl(issuancePreview.iofBrlCents)}</span>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>
                          (-) <TermTooltip termKey="spread">Spread cambial</TermTooltip> (1,00%)
                        </span>
                        <span className="font-mono">-{formatBrl(issuancePreview.spreadBrlCents)}</span>
                      </div>
                      <div className="flex justify-between text-muted">
                        <span>(-) Tarifa operacional fixa</span>
                        <span className="font-mono">-{formatBrl(issuancePreview.fixedFeeBrlCents)}</span>
                      </div>
                      <div className="flex justify-between border-t border-[#2C2924]/10 pt-2 font-semibold text-ink">
                        <span>(=) Líquido convertido (câmbio R$ 5,00)</span>
                        <span className="font-mono">{formatUsd(issuancePreview.usdCents)}</span>
                      </div>
                    </div>
                  </Accordion>
                </div>
              )}

              <button
                type="button"
                disabled={Boolean(brlValidationError)}
                onClick={handleEmit}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
              >
                <Coins className="h-4 w-4" aria-hidden="true" />
                <span>Emitir Recibo Vivo para Marina</span>
              </button>

              <div className="mt-4">
                <LinaTip
                  pose="cofrinho"
                  title="Lina explica"
                  message="Pense na cota como uma fatia de um imóvel em grupo: aqui, cada R$ 50 líquidos (US$ 10) viram 1 cota no seu recibo."
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 2 · Muda de mão
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina envia parte das cotas para Lucas
              </h2>
              <p className="mt-1.5 text-sm text-[#47423B]">
                Lucas já está aprovado. O <TermTooltip termKey="contrato">contrato</TermTooltip> confere e transfere na hora.
              </p>

              <div className="mt-4 rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] p-3 text-xs text-[#264634]">
                <strong>Destinatário aprovado:</strong> Lucas · <TermTooltip termKey="carteira">Carteira</TermTooltip> verificada ({LUCAS_ADDR.slice(0, 10)}...)
              </div>

              <div className="mt-4">
                <label htmlFor="transfer-input" className="block text-xs font-bold text-ink">
                  Quantas cotas transferir para Lucas?
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <input
                    id="transfer-input"
                    type="text"
                    inputMode="decimal"
                    value={transferCotasInput}
                    onChange={(e) => setTransferCotasInput(sanitizeNumericString(e.target.value))}
                    className="w-36 rounded-xl border border-[#2C2924]/25 bg-white px-3.5 py-2.5 font-mono text-base font-bold text-ink tabular-nums focus:border-[#2C2924] focus:outline-none focus:ring-2 focus:ring-[#2C2924]/20"
                  />
                  <span className="text-xs text-muted tabular-nums">
                    Disponível: {formatQuotaUnits(marinaQuotas)} cotas
                  </span>
                </div>
                {transferValidationError && (
                  <p className="mt-2 text-xs font-semibold text-[#9E3A32]" role="alert">
                    {transferValidationError}
                  </p>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-3.5 text-xs tabular-nums">
                <div>
                  <p className="text-muted">Saldo da Marina</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-ink">
                    {formatQuotaUnits(marinaQuotas)} cotas
                  </p>
                </div>
                <div>
                  <p className="text-muted">Saldo do Lucas</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-petrol">
                    {formatQuotaUnits(lucasQuotas)} cotas
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={Boolean(transferValidationError)}
                onClick={handleTransferToLucas}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Transferir para Lucas</span>
              </button>

              <div className="mt-3 text-center">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="text-xs font-bold text-muted underline decoration-[#8A6943]/60 underline-offset-4 hover:text-ink"
                >
                  Pular para testar bloqueio no Passo 3 →
                </button>
              </div>

              <div className="mt-4">
                <LinaTip
                  pose="apontando"
                  title="Lina explica"
                  message="Ninguém rasga o recibo antigo: o Livro Público apenas grava uma nova linha mostrando o novo dono."
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-terracotta-dark">
                Passo 3 · Regra que barra
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink">
                E se tentarem enviar para quem não pode receber?
              </h2>
              <p className="mt-1.5 text-sm text-[#47423B]">
                Carlos ainda não concluiu o cadastro. Veja como o próprio contrato impede o envio antes de mover saldo.
              </p>

              <div className="mt-4 rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-3.5 text-xs text-ink">
                <strong>Cenário selecionado:</strong>{' '}
                {blockRule === 'kyc_pending'
                  ? 'Carlos · Cadastro ainda pendente'
                  : blockRule === 'jurisdiction'
                    ? 'Jurisdição não habilitada'
                    : 'Tentativa acima do saldo da Marina'}
              </div>

              {blockMessage && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-[#9E3A32]/40 bg-[#FBECEB] p-3.5 text-xs leading-relaxed text-[#7A2922]"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="h-4 w-4 text-[#9E3A32]" aria-hidden="true" />
                    <span>Transferência barrada com segurança</span>
                  </div>
                  <p className="mt-1">{blockMessage}</p>
                </div>
              )}

              <div className="mt-4">
                <Accordion title="Testar outro motivo de bloqueio" subtitle="Opcional: jurisdição ou saldo insuficiente">
                  <fieldset className="space-y-2">
                    <legend className="sr-only">Escolha o cenário de bloqueio</legend>
                    {[
                      {
                        id: 'kyc_pending' as BlockRuleChoice,
                        label: 'Carlos · Cadastro ainda pendente',
                        desc: 'Carlos não enviou os documentos de verificação.',
                      },
                      {
                        id: 'jurisdiction' as BlockRuleChoice,
                        label: 'Jurisdição não habilitada',
                        desc: 'Carteira marcada com restrição de regra neste cenário.',
                      },
                      {
                        id: 'insufficient_balance' as BlockRuleChoice,
                        label: 'Tentativa acima do saldo',
                        desc: 'Tenta enviar 10 cotas a mais do que Marina possui.',
                      },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#2C2924]/15 bg-[#FAF8F3] p-2.5 text-xs"
                      >
                        <input
                          type="radio"
                          name="block-rule"
                          checked={blockRule === opt.id}
                          onChange={() => setBlockRule(opt.id)}
                          className="mt-0.5 accent-[#8A6943]"
                        />
                        <span>
                          <strong className="block text-ink">{opt.label}</strong>
                          <span className="text-[#47423B]">{opt.desc}</span>
                        </span>
                      </label>
                    ))}
                  </fieldset>
                </Accordion>
              </div>

              {!blockMessage ? (
                <>
                  <button
                    type="button"
                    onClick={handleTryBlockedTransfer}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8A6943] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#6E5232] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6943]"
                  >
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    <span>Testar bloqueio com Carlos</span>
                  </button>
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="text-xs font-bold text-muted underline decoration-[#8A6943]/60 underline-offset-4 hover:text-ink"
                    >
                      Ir direto para o Resgate (Passo 4) →
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
                  >
                    <span>Ir para o Passo 4: Resgate</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={handleTryBlockedTransfer}
                      className="text-xs font-bold text-[#6E5232] underline decoration-[#8A6943]/60 underline-offset-4 hover:text-ink"
                    >
                      Testar este bloqueio novamente
                    </button>
                  </div>
                </>
              )}

              <div className="mt-4">
                <LinaTip
                  pose="alerta"
                  title="Lina explica"
                  message="Bloquear antes da transferência protege quem envia e quem recebe — sem mover um centavo."
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 4 · É resgatada
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina devolve as cotas e recebe em reais
              </h2>
              <p className="mt-1.5 text-sm text-[#47423B]">
                Escolha o preço fictício no <TermTooltip termKey="oraculo">oráculo</TermTooltip> para ver que a cota pode subir ou cair.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {ORACLE_SCENARIOS.map((sc) => {
                  const selected = sc.id === oracleId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setOracleId(sc.id)}
                      className={`rounded-xl border p-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol ${
                        selected
                          ? 'border-petrol bg-petrol-light/70 ring-1 ring-petrol'
                          : 'border-[#2C2924]/15 bg-[#F4F2ED]/70 hover:border-[#8A6943]'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-bold text-ink">
                        {sc.id === 'up' && <TrendingUp className="h-3.5 w-3.5 text-[#355E47]" aria-hidden="true" />}
                        {sc.id === 'down' && <TrendingDown className="h-3.5 w-3.5 text-[#9E3A32]" aria-hidden="true" />}
                        <span>{sc.label}</span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-muted">{sc.tag}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-4 tabular-nums">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>Cotas para devolver</span>
                    <span className="font-mono">{formatQuotaUnits(marinaQuotas)} cotas</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between border-t border-[#2C2924]/10 pt-2">
                    <span className="text-sm font-bold text-ink">Valor líquido de volta</span>
                    <strong className="font-mono text-lg text-[#264634]">
                      {formatBrl(redeemedBrlCents ?? redemptionPreview.netBrlCents)}
                    </strong>
                  </div>
                </div>

                <Accordion
                  title="Ver cálculo completo do resgate"
                  subtitle="Valor em dólar, câmbio R$ 5,00 e tarifa fictícia de saída"
                >
                  <div className="space-y-2 text-xs tabular-nums">
                    <div className="flex justify-between text-muted">
                      <span>Valor bruto em dólar ({selectedOracle.label})</span>
                      <span className="font-mono">{formatUsd(redemptionPreview.grossUsdCents)}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>Convertido para reais (câmbio R$ 5,00)</span>
                      <span className="font-mono">{formatBrl(redemptionPreview.grossBrlCents)}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                      <span>(-) Tarifa fictícia de saída</span>
                      <span className="font-mono">-{formatBrl(redemptionPreview.exitFeeBrlCents)}</span>
                    </div>
                  </div>
                </Accordion>
              </div>

              {redeemedBrlCents !== null ? (
                <div className="mt-5 space-y-3 rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] p-4 text-sm text-[#264634]">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-[#355E47]" aria-hidden="true" />
                    <span>Resgate concluído! Recibo marcado como RESGATADA.</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Marina recebeu <strong>{formatBrl(redeemedBrlCents)}</strong> na simulação. Agora confira um contrato real na rede de teste!
                  </p>
                  <button
                    type="button"
                    onClick={onGoToVerify}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-4 py-3 text-sm font-bold text-white hover:bg-petrol-dark"
                  >
                    <span>Ir para “Verifique sua cota” na Sepolia</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={marinaQuotas <= 0n}
                  onClick={handleRedeem}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
                >
                  <span>Resgatar cotas da Marina</span>
                </button>
              )}

              <div className="mt-4">
                <LinaTip
                  pose={redeemedBrlCents !== null ? 'comemorando' : 'pensando'}
                  title="Lina explica"
                  message="O recibo garante transparência do histórico, mas o valor da cota oscila conforme os ativos."
                />
              </div>
            </div>
          )}

          {insideMode && (
            <div className="rounded-2xl border border-[#8A6943]/35 bg-[#FAF8F3] p-5 shadow-sm">
              <h3 className="font-display text-sm font-extrabold text-[#6E5232]">
                Glossário em 1 frase (Ver por dentro)
              </h3>
              <dl className="mt-3 space-y-2.5 text-xs">
                {GLOSSARY_ONE_LINERS.map((g) => (
                  <div key={g.term} className="border-b border-[#2C2924]/10 pb-2 last:border-none last:pb-0">
                    <dt className="font-bold text-ink">{g.term}</dt>
                    <dd className="mt-0.5 text-[#47423B]">{g.explanation}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Coluna Direita: O Recibo Vivo + Livro Público ao vivo */}
        <div className="space-y-5 lg:col-span-6">
          <LiveReceiptCard
            receiptCode="0001-MARINA"
            ownerName={
              redeemedBrlCents !== null
                ? 'Encerrado (devolvido por Marina)'
                : 'Marina (primeira vez investindo)'
            }
            ownerAddressShort={MARINA_ADDR}
            quotasRaw={marinaQuotas}
            oraclePriceUsdCents={selectedOracle.priceUsdCents}
            fxRateCentsPerUsd={DEFAULT_PARAMS.fxRateCentsPerUsd}
            stamp={stamp}
            sourceLabel="Simulação interativa"
            insideMode={insideMode}
            lastTechnicalLine={lastTechLine}
            shakeKey={shakeKey}
          />

          <PublicBookTimeline
            items={timelineItems}
            insideMode={insideMode}
            emptyMessage="Emita o recibo no Passo 1 para gravar a primeira linha no Livro Público."
          />
        </div>
      </div>
    </section>
  );
}
