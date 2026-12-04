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
import { sanitizeWalletAddress } from '../domain/validators';
import { Accordion } from './Accordion';
import { TermTooltip } from './TermTooltip';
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
    label: 'Consultando contrato na rede de teste Sepolia...',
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
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Cabeçalho direto + acesso 1 clique */}
      <div className="rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-light px-3 py-1 text-xs font-bold text-petrol">
              Anexo I · Somente leitura, sem cadastro e sem MetaMask
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Verifique sua cota na rede pública
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#47423B]">
              Escolha uma carteira pronta na{' '}
              <TermTooltip termKey="sepolia">rede de teste Sepolia</TermTooltip> ou cole um
              endereço 0x. Traduzimos os registros para português simples e mostramos o link do{' '}
              <TermTooltip termKey="etherscan">Etherscan</TermTooltip>.
            </p>
          </div>

          <a
            href={`${SEPOLIA_EXPLORER_BASE}/address/${DEFAULT_SEPOLIA_CONTRACT}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2C2924]/20 bg-[#F4F2ED] px-3.5 py-2 text-xs font-bold text-[#2C2924] hover:border-[#8A6943]"
          >
            <span>Contrato ({shortenAddress(DEFAULT_SEPOLIA_CONTRACT)})</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Botões de 1 clique */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
            Carteiras prontas para testar (1 clique):
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {WALLET_PRESETS.map((preset) => {
              const selected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetClick(preset)}
                  className={`rounded-xl border p-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2C2924] ${
                    selected
                      ? 'border-[#2C2924] bg-[#EAE6DC] ring-1 ring-[#2C2924]'
                      : 'border-[#2C2924]/15 bg-[#F4F2ED]/70 hover:border-[#8A6943]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-ink">
                      <Wallet className="h-3.5 w-3.5 text-[#8A6943]" aria-hidden="true" />
                      {preset.label}
                    </span>
                    <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#2C2924]">
                      {preset.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#47423B]">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Campo manual de endereço com sanitização */}
        <form onSubmit={handleFormSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="sepolia-wallet-input" className="sr-only">
            Endereço da carteira na Ethereum Sepolia
          </label>
          <input
            id="sepolia-wallet-input"
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(sanitizeWalletAddress(e.target.value))}
            placeholder="Cole um endereço 0x... da Ethereum Sepolia"
            className="flex-1 rounded-xl border border-[#2C2924]/25 bg-white px-3.5 py-2.5 font-mono text-xs text-ink sm:text-sm focus:border-[#2C2924] focus:outline-none focus:ring-2 focus:ring-[#2C2924]/20"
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
          className="flex items-center justify-center gap-3 rounded-2xl border border-[#2C2924]/15 bg-[#FAF8F3] p-10 text-sm font-semibold text-ink"
        >
          <Loader2 className="h-5 w-5 animate-spin text-[#8A6943]" aria-hidden="true" />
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
            <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#9E3A32]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded bg-white/80 px-2 py-0.5 font-mono text-xs font-bold text-[#9E3A32]">
                {viewState.outcome.error.kind === 'invalid_address'
                  ? 'ENDEREÇO INVÁLIDO'
                  : 'ERRO DE CONSULTA RPC (NÃO É SALDO ZERO)'}
              </span>
              <h2 className="mt-2 font-display text-lg font-extrabold">
                Não foi possível concluir a leitura agora
              </h2>
              <p className="mt-1 text-sm leading-relaxed">{viewState.outcome.error.message}</p>

              {insideMode && (
                <p className="mt-2 break-all rounded-lg bg-white/80 p-2.5 font-mono text-[11px] text-[#7A2922]">
                  Detalhes técnicos: {viewState.outcome.error.technicalDetails}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleRetryFresh}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#9E3A32] px-4 py-2 text-xs font-bold text-white hover:bg-[#7A2922]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tentar novamente na Sepolia</span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetClick(WALLET_PRESETS[2])}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#9E3A32]/40 bg-white px-4 py-2 text-xs font-bold text-[#7A2922] hover:bg-[#FAF8F3]"
                >
                  <span>Abrir exemplo local da Marina</span>
                </button>
              </div>
              <div className="mt-4">
                <LinaTip
                  pose="alerta"
                  title="Lina avisa"
                  message="Sem pânico: falha no servidor público não significa que suas cotas sumiram."
                />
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
              className="inline-flex items-center gap-1 font-bold text-[#264634] underline"
            >
              <span>Conferir no Etherscan Sepolia</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {viewState.outcome.data.missingMetadataWarning && (
            <div className="rounded-xl border border-[#836323]/40 bg-[#F7F1E1] px-4 py-2.5 text-xs font-medium text-[#5E4514]">
              Aviso de metadado: {viewState.outcome.data.missingMetadataWarning}
            </div>
          )}

          {/* Foco principal: Saldo (Recibo Vivo) + Linha do Tempo */}
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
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

              <LinaTip
                pose="checklist"
                title="Lina confere com você"
                message="Saldo zero e falha de conexão nunca se misturam: quando há erro de rede, um alerta vermelho explica."
              />
            </div>

            <div className="lg:col-span-7">
              <PublicBookTimeline
                items={viewState.outcome.data.timeline}
                insideMode={insideMode}
                emptyMessage="Esta carteira tem saldo zero e nenhuma movimentação nos blocos recentes — ou seja, não houve erro de rede."
              />
            </div>
          </div>

          {/* Detalhes avancados escondidos por padrao em accordions */}
          <div className="space-y-3">
            <Accordion
              title="Conferência: saldo do contrato × histórico de eventos"
              subtitle={viewState.outcome.data.reconciliation.headline}
            >
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#264634]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{viewState.outcome.data.reconciliation.headline}</span>
                </div>
                <p className="leading-relaxed text-[#47423B]">
                  {viewState.outcome.data.reconciliation.explanation}
                </p>
                <p className="font-mono text-[11px] text-muted">
                  Janela consultada: blocos {viewState.outcome.data.scannedFromBlock.toString()} até{' '}
                  {viewState.outcome.data.latestBlock.toString()}
                </p>
              </div>
            </Accordion>

            <Accordion
              title="Oráculo fictício de preço diário e alerta de atraso"
              subtitle="Referência fictícia: US$ 10,00 / cota (04/12/2026)"
            >
              <div className="space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-ink">
                    <Clock className="h-4 w-4 text-[#8A6943]" aria-hidden="true" />
                    <span>Simulação de atraso do oráculo</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStaleOracleTest((v) => !v)}
                    className="rounded-lg border border-[#2C2924]/20 bg-[#F4F2ED] px-2.5 py-1 text-[11px] font-bold text-ink hover:border-[#8A6943]"
                  >
                    {staleOracleTest ? 'Voltar para atualizado' : 'Simular preço desatualizado'}
                  </button>
                </div>

                {staleOracleTest ? (
                  <div className="rounded-xl border border-[#836323]/40 bg-[#F7F1E1] p-3 text-[#5E4514]">
                    <strong>Alerta: preço do Oráculo desatualizado (há 38 horas).</strong> O valor estimado em reais pode estar defasado. Preço publicado não comprova lastro.
                  </div>
                ) : (
                  <p className="text-[#47423B]">
                    Referência atual (fictícia): <strong>US$ 10,00 / cota</strong> · Atualizado em 04/12/2026. Preço publicado não constitui prova de lastro.
                  </p>
                )}

                <ul className="space-y-1 border-t border-[#2C2924]/10 pt-2 text-[11px] text-muted">
                  {ORACLE_HISTORY_SAMPLE.map((row) => (
                    <li key={row.date} className="flex justify-between font-mono">
                      <span>{row.date}</span>
                      <span>{row.priceUsd}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Accordion>

            <Accordion
              title="O que o registro na blockchain prova (e o que NÃO prova)"
              subtitle="Separação transparente entre prova técnica e lastro real"
            >
              <BlockchainBoundaryCard embedded />
            </Accordion>
          </div>
        </div>
      )}

      {/* Snapshot local explicitamente rotulado */}
      {viewState.mode === 'snapshot' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#836323]/40 bg-[#F7F1E1] px-4 py-2.5 text-xs font-bold text-[#5E4514]">
            ● Dados de exemplo (Snapshot local) — NÃO lidos da rede neste modo. Mostra emissão, transferência, bloqueio e resgate com segurança.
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

              <Accordion
                title="Conferência do snapshot"
                subtitle={snapshot.reconciliationHeadline}
              >
                <p className="text-xs leading-relaxed text-[#47423B]">
                  {snapshot.reconciliationExplanation}
                </p>
              </Accordion>

              <LinaTip
                pose="confiante"
                title="Lina mostra o exemplo"
                message="Este modo usa dados fictícios locais para você testar emissão, bloqueio e resgate mesmo sem internet."
              />
            </div>

            <div className="lg:col-span-7">
              <PublicBookTimeline items={snapshot.timeline} insideMode={insideMode} />
            </div>
          </div>

          <Accordion
            title="O que o registro na blockchain prova (e o que NÃO prova)"
            subtitle="Separação transparente entre prova técnica e lastro real"
          >
            <BlockchainBoundaryCard embedded />
          </Accordion>
        </div>
      )}
    </section>
  );
}
