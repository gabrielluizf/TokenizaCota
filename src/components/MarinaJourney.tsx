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
import {
  ChainEvent,
  TranslatedTimelineItem,
  ZERO_ADDRESS,
  translateEvent,
} from '../domain/eventTranslator';
import { GLOSSARY_ONE_LINERS, ORACLE_SCENARIOS } from '../domain/mockData';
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
        ? 'Esta transferência não passou porque Carlos ainda não concluiu a verificação de cadastro. O contrato protegeu as cotas e nada saiu da carteira da Marina.'
        : blockRule === 'jurisdiction'
          ? 'Esta transferência não passou porque a carteira de destino está marcada com restrição de jurisdição nesta regra fictícia.'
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
    setMarinaQuotas(0n);
    setLucasQuotas(0n);
    setInvestedBrlCents(0n);
    setRedeemedBrlCents(null);
    setStamp('AGUARDANDO');
    setBlockMessage(null);
    setEvents([]);
    setLastTechLine(undefined);
  }

  return (
    <section id="conteudo-principal" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-light px-3 py-1 text-xs font-bold text-petrol">
            Simulação guiada · Personagem Marina
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Acompanhe o ciclo completo da cota
          </h2>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-ink hover:border-petrol focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reiniciar simulação</span>
        </button>
      </div>

      {/* Barra de passos acessível */}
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
        {/* Coluna Esquerda: Painel interativo do passo atual */}
        <div className="space-y-5 lg:col-span-6">
          {step === 1 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 1 · Nasce (Emissão)
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina envia reais para criar sua primeira cota
              </h3>
              <p className="mt-1.5 text-sm text-slate-700">
                Digite quanto Marina quer simular. Todos os custos fictícios aparecem antes de emitir o recibo.
              </p>

              <div className="mt-4">
                <label htmlFor="brl-input" className="block text-xs font-bold text-ink">
                  Valor em reais (R$ 100 a R$ 50.000)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    id="brl-input"
                    type="number"
                    min={100}
                    max={50000}
                    step={50}
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="w-44 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-base font-bold text-ink tabular-nums focus:border-petrol focus:outline-none focus:ring-2 focus:ring-petrol/20"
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
                  <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
                    {brlValidationError}
                  </p>
                )}
              </div>

              {!brlValidationError && (
                <div className="mt-4 space-y-2 rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-4 text-sm tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Valor enviado pela Marina</span>
                    <strong className="font-mono">{formatBrl(issuancePreview.grossBrlCents)}</strong>
                  </div>
                  <div className="flex justify-between text-xs text-muted">
                    <span>(-) IOF fictício (0,38%)</span>
                    <span className="font-mono">-{formatBrl(issuancePreview.iofBrlCents)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted">
                    <span>(-) Spread cambial fictício (1,00%)</span>
                    <span className="font-mono">-{formatBrl(issuancePreview.spreadBrlCents)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted">
                    <span>(-) Tarifa operacional fixa</span>
                    <span className="font-mono">-{formatBrl(issuancePreview.fixedFeeBrlCents)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2">
                    <span className="font-semibold text-ink">(=) Líquido convertido (câmbio R$ 5,00)</span>
                    <strong className="font-mono text-petrol">{formatUsd(issuancePreview.usdCents)}</strong>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-slate-300 pt-2">
                    <span className="font-bold text-ink">Cotas emitidas (preço US$ 10,00/cota)</span>
                    <strong className="font-mono text-base text-petrol">
                      {formatQuotaUnits(issuancePreview.quotasRaw)} cotas
                    </strong>
                  </div>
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
                  pose="ola"
                  title="Lina explica"
                  message="Uma cota é como uma fatia de um bolo inteiro. Aqui, cada R$ 50 líquidos (US$ 10) viram 1,000000 cota registrada no recibo."
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 2 · Muda de mão (Transferência aprovada)
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina transfere parte das cotas para Lucas
              </h3>
              <p className="mt-1.5 text-sm text-slate-700">
                Lucas já concluiu a verificação de cadastro. O contrato confere isso e transfere na hora.
              </p>

              <div className="mt-4 rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] p-3.5 text-xs text-[#264634]">
                <strong>Destinatário aprovado:</strong> Lucas · Carteira verificada ({LUCAS_ADDR.slice(0, 10)}...)
              </div>

              <div className="mt-4">
                <label htmlFor="transfer-input" className="block text-xs font-bold text-ink">
                  Quantas cotas transferir para Lucas?
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    id="transfer-input"
                    type="number"
                    min={1}
                    step={1}
                    value={transferCotasInput}
                    onChange={(e) => setTransferCotasInput(e.target.value)}
                    className="w-40 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-base font-bold text-ink tabular-nums focus:border-petrol focus:outline-none focus:ring-2 focus:ring-petrol/20"
                  />
                  <span className="text-xs text-muted tabular-nums">
                    Disponível: {formatQuotaUnits(marinaQuotas)} cotas
                  </span>
                </div>
                {transferValidationError && (
                  <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
                    {transferValidationError}
                  </p>
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-[#FAF8F5] p-3.5 text-xs tabular-nums">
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

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={Boolean(transferValidationError)}
                  onClick={handleTransferToLucas}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-petrol-dark disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Transferir para Lucas</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-ink hover:border-petrol"
                >
                  <span>Ir para Passo 3</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                <LinaTip
                  pose="explicando"
                  title="Lina explica"
                  message="Quando a cota muda de mão, ninguém rasga o recibo antigo: o Livro Público apenas adiciona uma nova linha mostrando o novo dono."
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-terracotta-dark">
                Passo 3 · Regra que barra (Segurança na prática)
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                E se tentarem enviar para alguém sem cadastro aprovado?
              </h3>
              <p className="mt-1.5 text-sm text-slate-700">
                As regras ficam dentro do próprio contrato. Escolha um bloqueio para ver como o sistema barra e explica sem jargão.
              </p>

              <fieldset className="mt-4 space-y-2">
                <legend className="text-xs font-bold text-ink">Escolha o cenário de bloqueio:</legend>
                {[
                  {
                    id: 'kyc_pending' as BlockRuleChoice,
                    label: 'Carlos · Cadastro ainda pendente',
                    desc: 'Carlos não enviou os documentos de verificação.',
                  },
                  {
                    id: 'jurisdiction' as BlockRuleChoice,
                    label: 'Jurisdição não habilitada',
                    desc: 'Carteira marcada com restrição de país/regra neste cenário.',
                  },
                  {
                    id: 'insufficient_balance' as BlockRuleChoice,
                    label: 'Tentativa acima do saldo',
                    desc: 'Tenta enviar 10 cotas a mais do que Marina possui.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition ${
                      blockRule === opt.id
                        ? 'border-terracotta bg-terracotta-light/60'
                        : 'border-slate-200 bg-[#FAF8F5]/50 hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="block-rule"
                      checked={blockRule === opt.id}
                      onChange={() => setBlockRule(opt.id)}
                      className="mt-1 accent-[#C85A17]"
                    />
                    <span>
                      <strong className="block text-ink">{opt.label}</strong>
                      <span className="text-xs text-slate-700">{opt.desc}</span>
                    </span>
                  </label>
                ))}
              </fieldset>

              {blockMessage && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-[#9E3A32]/40 bg-[#FBECEB] p-3.5 text-xs leading-relaxed text-[#7A2922]"
                >
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="h-4 w-4 text-red-700" aria-hidden="true" />
                    <span>Transferência barrada com sucesso</span>
                  </div>
                  <p className="mt-1">{blockMessage}</p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleTryBlockedTransfer}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#8A6943] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#6E5232] focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                >
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>Testar regra que barra</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1 rounded-xl bg-petrol px-4 py-3 text-sm font-bold text-white hover:bg-petrol-dark"
                >
                  <span>Ir para Resgate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                <LinaTip
                  pose="alerta"
                  title="Lina explica"
                  message="Bloquear antes da transferência protege as duas pontas. E, quando não sei uma regra específica, eu aviso para conferir nos documentos oficiais."
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                Passo 4 · É resgatada (Oráculo fictício + volta em reais)
              </p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
                Marina devolve suas cotas e recebe de volta em reais
              </h3>
              <p className="mt-1.5 text-sm text-slate-700">
                O valor da cota muda conforme os ativos e o câmbio. Teste os três cenários do Oráculo fictício antes de resgatar.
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
                          : 'border-slate-200 bg-[#FAF8F5]/60 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs font-bold text-ink">
                        {sc.id === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />}
                        {sc.id === 'down' && <TrendingDown className="h-3.5 w-3.5 text-red-700" />}
                        <span>{sc.label}</span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-muted">{sc.tag}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2 rounded-xl border border-[#2C2924]/15 bg-[#F4F2ED] p-4 text-sm tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-700">Cotas que Marina vai resgatar</span>
                  <strong className="font-mono">{formatQuotaUnits(marinaQuotas)} cotas</strong>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Valor bruto em dólar ({selectedOracle.label})</span>
                  <span className="font-mono">{formatUsd(redemptionPreview.grossUsdCents)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Convertido para reais (câmbio R$ 5,00)</span>
                  <span className="font-mono">{formatBrl(redemptionPreview.grossBrlCents)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>(-) Tarifa fictícia de saída</span>
                  <span className="font-mono">-{formatBrl(redemptionPreview.exitFeeBrlCents)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2">
                  <span className="font-bold text-ink">(=) Valor líquido de volta para Marina</span>
                  <strong className="font-mono text-base text-petrol">
                    {formatBrl(redeemedBrlCents ?? redemptionPreview.netBrlCents)}
                  </strong>
                </div>
              </div>

              {redeemedBrlCents !== null ? (
                <div className="mt-4 space-y-3 rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] p-4 text-sm text-[#264634]">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Resgate concluído! Recibo arquivado como RESGATADA.</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Marina recebeu <strong>{formatBrl(redeemedBrlCents)}</strong> na simulação e a devolução ficou gravada no Livro Público. Agora confira dados reais na rede de teste!
                  </p>
                  <button
                    type="button"
                    onClick={onGoToVerify}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-petrol px-4 py-2.5 text-sm font-bold text-white hover:bg-petrol-dark"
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
                  pose={redeemedBrlCents !== null ? 'comemorando' : 'explicando'}
                  title="Lina explica"
                  message="Tokenizar ajuda a conferir cada passo em um registro público, mas não garante lucro: o preço da cota pode subir ou cair."
                />
              </div>
            </div>
          )}

          {insideMode && (
            <div className="rounded-2xl border border-terracotta/30 bg-white p-5 shadow-sm">
              <h4 className="font-display text-sm font-extrabold text-terracotta-dark">
                Glossário em 1 frase (Ver por dentro)
              </h4>
              <dl className="mt-3 space-y-2.5 text-xs">
                {GLOSSARY_ONE_LINERS.map((g) => (
                  <div key={g.term} className="border-b border-slate-100 pb-2 last:border-none last:pb-0">
                    <dt className="font-bold text-ink">{g.term}</dt>
                    <dd className="mt-0.5 text-slate-700">{g.explanation}</dd>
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
            emptyMessage="Clique em “Emitir Recibo Vivo para Marina” no Passo 1 para gravar a primeira linha no Livro Público."
          />
        </div>
      </div>
    </section>
  );
}
