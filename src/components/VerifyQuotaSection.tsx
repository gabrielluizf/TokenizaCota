import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  Wallet,
} from 'lucide-react';
import {
  DEFAULT_SEPOLIA_CONTRACT,
  SEPOLIA_EXPLORER_BASE,
  SepoliaFetchOutcome,
  clearSepoliaCache,
  fetchWalletQuotaReport,
} from '../domain/sepoliaReader';
import {
  ORACLE_HISTORY_SAMPLE,
  WALLET_PRESETS,
  WalletPreset,
  buildMarinaSnapshotReport,
} from '../domain/mockData';
import { shortenAddress } from '../domain/eventTranslator';
import { LiveReceiptCard } from './LiveReceiptCard';
import { PublicBookTimeline } from './PublicBookTimeline';
import { BlockchainBoundaryCard } from './BlockchainBoundaryCard';
import { LinaTip } from './LinaTip';

interface VerifyQuotaSectionProps {
  insideMode: boolean;
}

type ViewState =
  | { mode: 'loading'; label: string }
  | { mode: 'live'; outcome: Extract<SepoliaFetchOutcome, { ok: true }> }
  | { mode: 'error'; outcome: Extract<SepoliaFetchOutcome, { ok: false }> }
  | { mode: 'snapshot' };

export function VerifyQuotaSection({ insideMode }: VerifyQuotaSectionProps) {
  const [addressInput, setAddressInput] = useState<string>(WALLET_PRESETS[0].address ?? '');
  const [activePresetId, setActivePresetId] = useState<WalletPreset['id']>('active');
  const [viewState, setViewState] = useState<ViewState>({
    mode: 'loading',
    label: 'Consultando contrato na Ethereum Sepolia...',
  });
  const [staleOracleTest, setStaleOracleTest] = useState<boolean>(false);

  async function runLiveQuery(
    targetAddress: string,
    options: { bypassCache?: boolean; simulateNetworkFailure?: boolean } = {},
  ) {
    setViewState({ mode: 'loading', label: 'Consultando saldo e eventos na rede de teste Sepolia...' });
    const result = await fetchWalletQuotaReport(targetAddress, options);
    if (result.ok) {
      setViewState({ mode: 'live', outcome: result });
    } else {
      setViewState({ mode: 'error', outcome: result });
    }
  }

  useEffect(() => {
    void runLiveQuery(WALLET_PRESETS[0].address ?? '');
  }, []);

  function handlePresetClick(preset: WalletPreset) {
    setActivePresetId(preset.id);
    if (preset.address) {
      setAddressInput(preset.address);
    }

    if (preset.mode === 'snapshot') {
      setViewState({ mode: 'snapshot' });
      return;
    }

    if (preset.mode === 'simulate_error') {
      void runLiveQuery(preset.address ?? '', { simulateNetworkFailure: true });
      return;
    }

    void runLiveQuery(preset.address ?? '');
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setActivePresetId('active');
    void runLiveQuery(addressInput);
  }

  function handleRetryFresh() {
    clearSepoliaCache();
    void runLiveQuery(addressInput, { bypassCache: true });
  }

  const snapshot = buildMarinaSnapshotReport();

  return (
    <section id="conteudo-principal" className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Cabeçalho e barra de acesso de 1 clique (Item 9.2-A d) */}
      <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-light px-3 py-1 text-xs font-bold text-petrol">
              Anexo I · Página “Verifique sua cota” (somente leitura, sem MetaMask)
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Confira sozinho na rede de teste Sepolia
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-slate-700">
              Escolha uma carteira de teste pronta com 1 clique ou cole qualquer endereço da Sepolia. O sistema lê saldo e eventos direto do contrato e traduz para português simples.
            </p>
          </div>

          <a
            href={`${SEPOLIA_EXPLORER_BASE}/address/${DEFAULT_SEPOLIA_CONTRACT}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-petrol hover:border-petrol"
          >
            <span>Contrato na Sepolia ({shortenAddress(DEFAULT_SEPOLIA_CONTRACT)})</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Botões de 1 clique */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
            Carteiras de teste prontas (1 clique, sem login):
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {WALLET_PRESETS.map((preset) => {
              const selected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`rounded-xl border p-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol ${
                    selected
                      ? 'border-petrol bg-petrol-light/70 ring-1 ring-petrol'
                      : 'border-slate-200 bg-[#FAF8F5]/60 hover:border-petrol/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-ink">
                      <Wallet className="h-3.5 w-3.5 text-petrol" aria-hidden="true" />
                      {preset.label}
                    </span>
                    <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-petrol">
                      {preset.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-slate-700">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Campo manual de endereço */}
        <form onSubmit={handleFormSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="sepolia-wallet-input" className="sr-only">
            Endereço da carteira na Ethereum Sepolia
          </label>
          <input
            id="sepolia-wallet-input"
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder="Cole um endereço 0x... da Ethereum Sepolia"
            className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-ink sm:text-sm focus:border-petrol focus:outline-none focus:ring-2 focus:ring-petrol/20"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-petrol px-5 py-2.5 text-sm font-bold text-white hover:bg-petrol-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-petrol"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Consultar na Sepolia</span>
          </button>
        </form>
      </div>

      {/* Estado de carregamento */}
      {viewState.mode === 'loading' && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-10 text-sm font-semibold text-petrol"
        >
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          <span>{viewState.label}</span>
        </div>
      )}

      {/* Estado de erro explícito (SEMPRE separado de saldo zero!) */}
      {viewState.mode === 'error' && (
        <div
          role="alert"
          className="rounded-2xl border-2 border-[#9E3A32]/50 bg-[#FBECEB] p-6 text-[#7A2922] shadow-sm"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-red-700" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded bg-red-100 px-2 py-0.5 font-mono text-xs font-bold text-red-800">
                {viewState.outcome.error.kind === 'invalid_address'
                  ? 'ENDEREÇO INVÁLIDO'
                  : 'ERRO DE CONSULTA RPC (NÃO É SALDO ZERO)'}
              </span>
              <h3 className="mt-2 font-display text-lg font-extrabold">
                Não foi possível concluir a leitura agora
              </h3>
              <p className="mt-1 text-sm leading-relaxed">{viewState.outcome.error.message}</p>

              {insideMode && (
                <p className="mt-2 break-all rounded-lg bg-white/80 p-2.5 font-mono text-[11px] text-red-900">
                  Detalhes técnicos: {viewState.outcome.error.technicalDetails}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleRetryFresh}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tentar novamente na Sepolia</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetClick(WALLET_PRESETS[2])}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-4 py-2 text-xs font-bold text-red-900 hover:bg-red-100"
                >
                  <span>Abrir snapshot local (dados de exemplo)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Leitura REAL ao vivo da Sepolia */}
      {viewState.mode === 'live' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#355E47]/35 bg-[#EBF3EE] px-4 py-2.5 text-xs text-[#264634]">
            <span className="font-bold">
              ● Lido ao vivo da Ethereum Sepolia (Chain ID {viewState.outcome.data.chainId}) · Bloco{' '}
              {viewState.outcome.data.latestBlock.toString()}
              {viewState.outcome.fromCache ? ' · Cache local rápido' : ''}
            </span>
            <a
              href={`${SEPOLIA_EXPLORER_BASE}/token/${viewState.outcome.data.contractAddress}?a=${viewState.outcome.data.walletAddress}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-emerald-900 underline"
            >
              <span>Conferir esta carteira no Etherscan Sepolia</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {viewState.outcome.data.missingMetadataWarning && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-950">
              Aviso de metadado: {viewState.outcome.data.missingMetadataWarning}
            </div>
          )}

          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <LiveReceiptCard
                receiptCode={`SEPOLIA-${viewState.outcome.data.tokenSymbol}`}
                ownerName={`Carteira consultada (${shortenAddress(viewState.outcome.data.walletAddress)})`}
                ownerAddressShort={viewState.outcome.data.walletAddress}
                quotasRaw={viewState.outcome.data.balanceRaw}
                decimals={viewState.outcome.data.decimals}
                oraclePriceUsdCents={1_000n}
                fxRateCentsPerUsd={500n}
                stamp={viewState.outcome.data.balanceRaw === 0n ? 'AGUARDANDO' : 'EMITIDA'}
                sourceLabel="Lido da Sepolia"
                insideMode={insideMode}
                lastTechnicalLine={`RPC ativo: ${viewState.outcome.data.rpcUsed} · Contrato: ${viewState.outcome.data.contractAddress}`}
              />

              {/* Reconciliação saldo x eventos */}
              <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-petrol">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Conferência: saldo do contrato × eventos</span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-ink">
                  {viewState.outcome.data.reconciliation.headline}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {viewState.outcome.data.reconciliation.explanation}
                </p>
                <p className="mt-2 font-mono text-[11px] text-muted">
                  Janela consultada: blocos {viewState.outcome.data.scannedFromBlock.toString()} até{' '}
                  {viewState.outcome.data.latestBlock.toString()}
                </p>
              </div>

              {/* Oráculo fictício com estado desatualizado testável */}
              <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-4 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink">
                    <Clock className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    <span>Oráculo fictício de valor diário</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStaleOracleTest((v) => !v)}
                    className="rounded-lg border border-slate-200 bg-[#FAF8F5] px-2.5 py-1 text-[11px] font-bold text-ink hover:border-petrol"
                  >
                    {staleOracleTest ? 'Voltar para atualizado' : 'Simular preço desatualizado'}
                  </button>
                </div>

                {staleOracleTest ? (
                  <div className="mt-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                    <strong>Alerta: preço do Oráculo desatualizado (há 38 horas).</strong> O valor estimado em reais pode estar defasado. Preço publicado não comprova lastro.
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-slate-700">
                    Referência atual (fictícia): <strong>US$ 10,00 / cota</strong> · Atualizado em 04/12/2026. Preço publicado não constitui prova de lastro.
                  </p>
                )}

                <ul className="mt-2.5 space-y-1 border-t border-slate-100 pt-2 text-[11px] text-muted">
                  {ORACLE_HISTORY_SAMPLE.map((row) => (
                    <li key={row.date} className="flex justify-between font-mono">
                      <span>{row.date}</span>
                      <span>{row.priceUsd}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <PublicBookTimeline
                items={viewState.outcome.data.timeline}
                insideMode={insideMode}
                emptyMessage="Esta carteira tem saldo zero e nenhuma movimentação nos blocos recentes consultados — ou seja, não houve erro de rede, ela realmente não tem eventos aqui."
              />
            </div>
          </div>
        </div>
      )}

      {/* Snapshot local explicitamente rotulado */}
      {viewState.mode === 'snapshot' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#836323]/40 bg-[#F7F1E1] px-4 py-2.5 text-xs font-bold text-[#5E4514]">
            ● Dados de exemplo (Snapshot local) — NÃO lidos da rede neste modo. Usado para demonstrar emissão, transferência, bloqueio e resgate mesmo sem internet ou contrato próprio.
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <LiveReceiptCard
                receiptCode="SNAPSHOT-MARINA"
                ownerName="Marina (Snapshot fictício)"
                ownerAddressShort={snapshot.walletAddress}
                quotasRaw={snapshot.balanceRaw}
                oraclePriceUsdCents={1_000n}
                fxRateCentsPerUsd={500n}
                stamp="RESGATADA"
                sourceLabel="Dados de exemplo (Snapshot)"
                insideMode={insideMode}
                lastTechnicalLine={snapshot.contractAddress}
              />

              <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-petrol">
                  Conferência do snapshot
                </p>
                <p className="mt-1 text-sm font-bold text-ink">{snapshot.reconciliationHeadline}</p>
                <p className="mt-1 text-xs text-slate-700">{snapshot.reconciliationExplanation}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <PublicBookTimeline items={snapshot.timeline} insideMode={insideMode} />
            </div>
          </div>
        </div>
      )}

      <LinaTip
        pose="explicando"
        title="Lina lembra"
        message="Saldo zero e erro de rede são coisas diferentes: se o servidor falhar, a tela avisa com clareza em vez de dizer que você tem zero cotas."
      />

      <BlockchainBoundaryCard />
    </section>
  );
}
