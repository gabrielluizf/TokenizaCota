import { formatQuotaUnits, formatRawUnits } from './quotaMath';

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

export type ChainEventKind = 'mint' | 'transfer_in' | 'transfer_out' | 'burn' | 'blocked';

export interface ChainEvent {
  id: string; // txHash:logIndex
  txHash: string;
  blockNumber: bigint;
  transactionIndex: number;
  logIndex: number;
  timestampSec?: number;
  from: string;
  to: string;
  amountRaw: bigint;
  eventName: 'Transfer' | 'TransferBlocked';
  reasonCode?: string;
}

export interface TranslatedTimelineItem {
  id: string;
  kind: ChainEventKind;
  stampLabel: 'EMITIDA' | 'TRANSFERIDA' | 'RECEBIDA' | 'RESGATADA' | 'BARRADA';
  headline: string;
  subline: string;
  dateLabel: string;
  amountFormatted: string;
  counterpartyShort: string;
  txHash: string;
  blockNumber: string;
  logIndex: number;
  explorerUrl?: string;
  technicalSummary: string;
  rawUnitsFormatted: string;
}

export interface ReconciliationResult {
  status: 'match' | 'empty_ok' | 'window_divergence';
  contractBalanceRaw: bigint;
  reconstructedDeltaRaw: bigint;
  headline: string;
  explanation: string;
}

export function shortenAddress(address: string): string {
  if (!address || address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatDatePtBr(timestampSec?: number): string {
  if (!timestampSec) return 'Data em confirmação';
  const date = new Date(timestampSec * 1000);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

/** Remove eventos repetidos por (txHash, logIndex) e ordena cronologicamente (mesmo bloco inclusive). */
export function deduplicateAndSortEvents(events: ChainEvent[]): ChainEvent[] {
  const map = new Map<string, ChainEvent>();
  for (const ev of events) {
    const key = `${ev.txHash.toLowerCase()}:${ev.logIndex}`;
    if (!map.has(key)) {
      map.set(key, ev);
    }
  }
  return Array.from(map.values()).sort((a, b) => {
    if (a.blockNumber !== b.blockNumber) {
      return a.blockNumber < b.blockNumber ? -1 : 1;
    }
    if (a.transactionIndex !== b.transactionIndex) {
      return a.transactionIndex - b.transactionIndex;
    }
    return a.logIndex - b.logIndex;
  });
}

function translateBlockReason(reasonCode?: string): string {
  switch (reasonCode) {
    case 'RECIPIENT_KYC_PENDING':
      return 'Esta transferência não passou porque o destinatário ainda não concluiu a verificação de cadastro.';
    case 'JURISDICTION_BLOCKED':
      return 'Esta transferência não passou porque o destino pertence a uma jurisdição não habilitada nesta regra.';
    case 'INSUFFICIENT_BALANCE':
      return 'Esta transferência não passou porque a carteira não tinha cotas suficientes no momento.';
    default:
      return 'Esta transferência foi barrada por uma regra automática de segurança antes de mover cotas.';
  }
}

export function classifyEventForWallet(event: ChainEvent, walletAddress: string): ChainEventKind {
  if (event.eventName === 'TransferBlocked') {
    return 'blocked';
  }
  const wallet = walletAddress.toLowerCase();
  const from = event.from.toLowerCase();
  const to = event.to.toLowerCase();

  if (from === ZERO_ADDRESS && to === wallet) {
    return 'mint';
  }
  if (to === ZERO_ADDRESS && from === wallet) {
    return 'burn';
  }
  if (to === wallet) {
    return 'transfer_in';
  }
  return 'transfer_out';
}

export function translateEvent(
  event: ChainEvent,
  walletAddress: string,
  decimals: number,
  unitSingular = 'cota',
  unitPlural = 'cotas',
  explorerBaseUrl = 'https://sepolia.etherscan.io',
): TranslatedTimelineItem {
  const kind = classifyEventForWallet(event, walletAddress);
  const amountFormatted = formatQuotaUnits(event.amountRaw, decimals, 6);
  const rawUnitsFormatted = formatRawUnits(event.amountRaw);
  const unitLabel = event.amountRaw === 10n ** BigInt(decimals) ? unitSingular : unitPlural;
  const dateLabel = formatDatePtBr(event.timestampSec);
  const explorerUrl = event.txHash.startsWith('0x') && event.txHash.length === 66
    ? `${explorerBaseUrl}/tx/${event.txHash}`
    : undefined;

  if (kind === 'mint') {
    return {
      id: event.id,
      kind,
      stampLabel: 'EMITIDA',
      headline: `Você recebeu ${amountFormatted} ${unitLabel} emitidas neste contrato`,
      subline: 'Registro de criação (endereço zero -> sua carteira). Isso prova a emissão do token, não o pagamento bancário.',
      dateLabel,
      amountFormatted,
      counterpartyShort: 'Emissão do contrato',
      txHash: event.txHash,
      blockNumber: event.blockNumber.toString(),
      logIndex: event.logIndex,
      explorerUrl,
      technicalSummary: `Evento Transfer(from=0x0000...0000, to=${shortenAddress(event.to)}, value=${rawUnitsFormatted} unidades mínimas)`,
      rawUnitsFormatted,
    };
  }

  if (kind === 'burn') {
    return {
      id: event.id,
      kind,
      stampLabel: 'RESGATADA',
      headline: `Você devolveu ${amountFormatted} ${unitLabel} para resgate`,
      subline: 'As cotas foram encerradas no registro público (enviadas ao endereço zero) para liberar o valor ao investidor.',
      dateLabel,
      amountFormatted,
      counterpartyShort: 'Encerramento / Resgate',
      txHash: event.txHash,
      blockNumber: event.blockNumber.toString(),
      logIndex: event.logIndex,
      explorerUrl,
      technicalSummary: `Evento Transfer(from=${shortenAddress(event.from)}, to=0x0000...0000, value=${rawUnitsFormatted} unidades mínimas)`,
      rawUnitsFormatted,
    };
  }

  if (kind === 'blocked') {
    return {
      id: event.id,
      kind,
      stampLabel: 'BARRADA',
      headline: `Tentativa de transferir ${amountFormatted} ${unitLabel} foi barrada`,
      subline: translateBlockReason(event.reasonCode),
      dateLabel,
      amountFormatted,
      counterpartyShort: shortenAddress(event.to),
      txHash: event.txHash,
      blockNumber: event.blockNumber.toString(),
      logIndex: event.logIndex,
      explorerUrl,
      technicalSummary: `Evento TransferBlocked(reason=${event.reasonCode ?? 'RULE_DENIED'}, value=${rawUnitsFormatted})`,
      rawUnitsFormatted,
    };
  }

  if (kind === 'transfer_in') {
    return {
      id: event.id,
      kind,
      stampLabel: 'RECEBIDA',
      headline: `Você recebeu ${amountFormatted} ${unitLabel} de ${shortenAddress(event.from)}`,
      subline: 'Transferência entre carteiras confirmada e registrada no livro público.',
      dateLabel,
      amountFormatted,
      counterpartyShort: shortenAddress(event.from),
      txHash: event.txHash,
      blockNumber: event.blockNumber.toString(),
      logIndex: event.logIndex,
      explorerUrl,
      technicalSummary: `Evento Transfer(from=${shortenAddress(event.from)}, to=${shortenAddress(event.to)}, value=${rawUnitsFormatted})`,
      rawUnitsFormatted,
    };
  }

  return {
    id: event.id,
    kind,
    stampLabel: 'TRANSFERIDA',
    headline: `Você transferiu ${amountFormatted} ${unitLabel} para ${shortenAddress(event.to)}`,
    subline: 'As cotas mudaram de mão e o novo dono passou a constar no registro.',
    dateLabel,
    amountFormatted,
    counterpartyShort: shortenAddress(event.to),
    txHash: event.txHash,
    blockNumber: event.blockNumber.toString(),
    logIndex: event.logIndex,
    explorerUrl,
    technicalSummary: `Evento Transfer(from=${shortenAddress(event.from)}, to=${shortenAddress(event.to)}, value=${rawUnitsFormatted})`,
    rawUnitsFormatted,
  };
}

/**
 * Compara o saldo lido diretamente do contrato com o saldo liquido reconstruido pelos eventos da janela.
 */
export function reconcileBalance(
  contractBalanceRaw: bigint,
  events: ChainEvent[],
  walletAddress: string,
  scannedFromBlock: bigint,
): ReconciliationResult {
  const wallet = walletAddress.toLowerCase();
  let net = 0n;
  let validTransfers = 0;

  for (const ev of events) {
    if (ev.eventName !== 'Transfer') continue;
    validTransfers += 1;
    if (ev.to.toLowerCase() === wallet) {
      net += ev.amountRaw;
    }
    if (ev.from.toLowerCase() === wallet) {
      net -= ev.amountRaw;
    }
  }

  if (contractBalanceRaw === 0n && validTransfers === 0) {
    return {
      status: 'empty_ok',
      contractBalanceRaw,
      reconstructedDeltaRaw: 0n,
      headline: 'Saldo zerado confirmado (sem eventos na janela consultada)',
      explanation: `O contrato respondeu saldo 0 e não há movimentações entre o bloco ${scannedFromBlock.toString()} e o bloco mais recente.`,
    };
  }

  if (net === contractBalanceRaw) {
    return {
      status: 'match',
      contractBalanceRaw,
      reconstructedDeltaRaw: net,
      headline: 'Saldo do contrato bate 100% com a linha do tempo',
      explanation: 'A soma das entradas menos as saídas registradas nos eventos é exatamente igual ao saldo atual lido do contrato.',
    };
  }

  return {
    status: 'window_divergence',
    contractBalanceRaw,
    reconstructedDeltaRaw: net,
    headline: 'Diferença detectada entre saldo atual e janela recente de eventos',
    explanation: `O saldo atual no contrato é diferente da soma dos eventos lidos desde o bloco ${scannedFromBlock.toString()}. Isso pode ocorrer quando houve movimentações mais antigas antes dessa janela.`,
  };
}
