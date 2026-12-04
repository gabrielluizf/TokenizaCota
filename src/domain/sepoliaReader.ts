import { createPublicClient, getAddress, http, isAddress, parseAbi, parseAbiItem } from 'viem';
import { sepolia } from 'viem/chains';
import {
  ChainEvent,
  ReconciliationResult,
  TranslatedTimelineItem,
  deduplicateAndSortEvents,
  reconcileBalance,
  translateEvent,
} from './eventTranslator';
import { isSafeAddress, sanitizeWalletAddress } from './validators';

export const SEPOLIA_CHAIN_ID = 11155111;
export const SEPOLIA_EXPLORER_BASE = 'https://sepolia.etherscan.io';

export const DEFAULT_SEPOLIA_CONTRACT =
  (import.meta.env?.VITE_SEPOLIA_CONTRACT_ADDRESS as string | undefined)?.trim() ||
  '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238';

const CONFIGURED_START_BLOCK = (import.meta.env?.VITE_SEPOLIA_START_BLOCK as string | undefined)?.trim();

export const SEPOLIA_PUBLIC_RPCS = [
  'https://ethereum-sepolia-rpc.publicnode.com',
  'https://sepolia.gateway.tenderly.co',
  'https://eth-sepolia.api.onfinality.io/public',
  'https://1rpc.io/sepolia',
] as const;

const ERC20_ABI = parseAbi([
  'function name() view returns (string)',
  'function symbol() view returns (string)',
  'function decimals() view returns (uint8)',
  'function balanceOf(address owner) view returns (uint256)',
]);

const TRANSFER_EVENT = parseAbiItem(
  'event Transfer(address indexed from, address indexed to, uint256 value)',
);

const LOG_CHUNK_SIZE = 2_000n;
const MAX_WINDOWS = 5; // Ate 10.000 blocos recentes em janelas de 2.000 blocos
const RPC_TIMEOUT_MS = 7_500;

export interface SepoliaWalletReport {
  source: 'sepolia-live';
  rpcUsed: string;
  chainId: number;
  contractAddress: string;
  walletAddress: string;
  tokenName: string;
  tokenSymbol: string;
  decimals: number;
  balanceRaw: bigint;
  latestBlock: bigint;
  scannedFromBlock: bigint;
  timeline: TranslatedTimelineItem[];
  reconciliation: ReconciliationResult;
  missingMetadataWarning?: string;
}

export type SepoliaQueryErrorKind = 'invalid_address' | 'rpc_error';

export interface SepoliaQueryError {
  kind: SepoliaQueryErrorKind;
  message: string;
  technicalDetails: string;
  attemptedRpcs: string[];
}

export type SepoliaFetchOutcome =
  | { ok: true; data: SepoliaWalletReport; fromCache: boolean }
  | { ok: false; error: SepoliaQueryError };

const reportCache = new Map<string, SepoliaWalletReport>();

export function clearSepoliaCache(): void {
  reportCache.clear();
}

function getCacheKey(contractAddress: string, walletAddress: string): string {
  return `${contractAddress.toLowerCase()}:${walletAddress.toLowerCase()}`;
}

async function querySingleRpc(
  rpcUrl: string,
  contractAddress: `0x${string}`,
  walletAddress: `0x${string}`,
): Promise<SepoliaWalletReport> {
  const client = createPublicClient({
    chain: sepolia,
    transport: http(rpcUrl, {
      timeout: RPC_TIMEOUT_MS,
      retryCount: 0,
    }),
  });

  const latestBlock = await client.getBlockNumber();

  let tokenName = 'Cota Tokenizada (Sepolia)';
  let tokenSymbol = 'COTA';
  let decimals = 6;
  let missingMetadataWarning: string | undefined;

  const [nameRes, symbolRes, decimalsRes, balanceRaw] = await Promise.all([
    client.readContract({ address: contractAddress, abi: ERC20_ABI, functionName: 'name' }).catch(() => null),
    client.readContract({ address: contractAddress, abi: ERC20_ABI, functionName: 'symbol' }).catch(() => null),
    client.readContract({ address: contractAddress, abi: ERC20_ABI, functionName: 'decimals' }).catch(() => null),
    client.readContract({
      address: contractAddress,
      abi: ERC20_ABI,
      functionName: 'balanceOf',
      args: [walletAddress],
    }),
  ]);

  if (typeof nameRes === 'string' && nameRes.trim()) tokenName = nameRes;
  else missingMetadataWarning = 'Nome do contrato ausente; exibindo identificação padrão.';

  if (typeof symbolRes === 'string' && symbolRes.trim()) tokenSymbol = symbolRes;
  if (typeof decimalsRes === 'number') decimals = decimalsRes;
  else missingMetadataWarning = 'Campo decimals ausente; assumindo 6 casas decimais.';

  const minBlock = CONFIGURED_START_BLOCK && /^\d+$/.test(CONFIGURED_START_BLOCK)
    ? BigInt(CONFIGURED_START_BLOCK)
    : latestBlock > LOG_CHUNK_SIZE * BigInt(MAX_WINDOWS)
      ? latestBlock - LOG_CHUNK_SIZE * BigInt(MAX_WINDOWS) + 1n
      : 0n;

  const rawEvents: ChainEvent[] = [];
  let cursorTo = latestBlock;
  let scannedFromBlock = latestBlock;
  let windowsFetched = 0;

  while (cursorTo >= minBlock && windowsFetched < MAX_WINDOWS) {
    const windowStart = cursorTo >= LOG_CHUNK_SIZE - 1n ? cursorTo - LOG_CHUNK_SIZE + 1n : 0n;
    const fromBlock = windowStart < minBlock ? minBlock : windowStart;
    scannedFromBlock = fromBlock;

    const [incomingLogs, outgoingLogs] = await Promise.all([
      client.getLogs({
        address: contractAddress,
        event: TRANSFER_EVENT,
        args: { to: walletAddress },
        fromBlock,
        toBlock: cursorTo,
      }),
      client.getLogs({
        address: contractAddress,
        event: TRANSFER_EVENT,
        args: { from: walletAddress },
        fromBlock,
        toBlock: cursorTo,
      }),
    ]);

    for (const log of [...incomingLogs, ...outgoingLogs]) {
      const txHash = log.transactionHash ?? '0x';
      const logIndex = Number(log.logIndex ?? 0);
      rawEvents.push({
        id: `${txHash}:${logIndex}`,
        txHash,
        blockNumber: log.blockNumber ?? 0n,
        transactionIndex: Number(log.transactionIndex ?? 0),
        logIndex,
        from: log.args.from ?? '0x0000000000000000000000000000000000000000',
        to: log.args.to ?? '0x0000000000000000000000000000000000000000',
        amountRaw: log.args.value ?? 0n,
        eventName: 'Transfer',
      });
    }

    windowsFetched += 1;
    if (fromBlock === 0n || fromBlock <= minBlock) break;
    cursorTo = fromBlock - 1n;
  }

  const orderedEvents = deduplicateAndSortEvents(rawEvents);

  // Busca timestamps apenas para os blocos encontrados (limitado aos 12 mais recentes para preservar cota RPC)
  const recentEvents = orderedEvents.slice(-12);
  const uniqueBlocks = Array.from(new Set(recentEvents.map((ev) => ev.blockNumber)));
  const blockTimestampMap = new Map<bigint, number>();

  await Promise.all(
    uniqueBlocks.map(async (bn) => {
      try {
        const block = await client.getBlock({ blockNumber: bn });
        blockTimestampMap.set(bn, Number(block.timestamp));
      } catch {
        // Fallback gracioso: mantem "Data em confirmacao" se o RPC omitir timestamp
      }
    }),
  );

  const enrichedEvents = recentEvents.map((ev) => ({
    ...ev,
    timestampSec: blockTimestampMap.get(ev.blockNumber),
  }));

  const timeline = enrichedEvents
    .map((ev) => translateEvent(ev, walletAddress, decimals, 'cota', 'cotas', SEPOLIA_EXPLORER_BASE))
    .reverse(); // Mais recente primeiro na leitura humana

  const reconciliation = reconcileBalance(balanceRaw, orderedEvents, walletAddress, scannedFromBlock);

  return {
    source: 'sepolia-live',
    rpcUsed: rpcUrl,
    chainId: SEPOLIA_CHAIN_ID,
    contractAddress,
    walletAddress,
    tokenName,
    tokenSymbol,
    decimals,
    balanceRaw,
    latestBlock,
    scannedFromBlock,
    timeline,
    reconciliation,
    missingMetadataWarning,
  };
}

export interface FetchOptions {
  contractAddress?: string;
  bypassCache?: boolean;
  simulateNetworkFailure?: boolean;
  rpcs?: readonly string[];
}

export async function fetchWalletQuotaReport(
  rawWalletAddress: string,
  options: FetchOptions = {},
): Promise<SepoliaFetchOutcome> {
  const trimmed = sanitizeWalletAddress(rawWalletAddress);
  if (!isSafeAddress(trimmed) || !isAddress(trimmed)) {
    return {
      ok: false,
      error: {
        kind: 'invalid_address',
        message: 'Esse endereço de carteira não está completo. Um endereço válido começa com 0x e tem 42 caracteres.',
        technicalDetails: `Entrada recebida: "${trimmed || '(vazio)'}" não passou em viem.isAddress().`,
        attemptedRpcs: [],
      },
    };
  }

  const contractRaw = sanitizeWalletAddress(options.contractAddress ?? DEFAULT_SEPOLIA_CONTRACT);
  if (!isSafeAddress(contractRaw) || !isAddress(contractRaw)) {
    return {
      ok: false,
      error: {
        kind: 'rpc_error',
        message: 'Não foi possível identificar o endereço do contrato configurado na rede de teste.',
        technicalDetails: `Contrato inválido: ${contractRaw}`,
        attemptedRpcs: [],
      },
    };
  }

  const walletAddress = getAddress(trimmed);
  const contractAddress = getAddress(contractRaw);

  if (options.simulateNetworkFailure) {
    return {
      ok: false,
      error: {
        kind: 'rpc_error',
        message: 'Não consegui consultar a rede Sepolia agora (simulação de falha de rede). Isso não significa que o saldo seja zero.',
        technicalDetails: 'Falha simulada pelo botão de teste para validar separação entre erro RPC e saldo zero.',
        attemptedRpcs: [...SEPOLIA_PUBLIC_RPCS],
      },
    };
  }

  const cacheKey = getCacheKey(contractAddress, walletAddress);
  if (!options.bypassCache) {
    const cached = reportCache.get(cacheKey);
    if (cached) {
      return { ok: true, data: cached, fromCache: true };
    }
  }

  const rpcList = options.rpcs ?? SEPOLIA_PUBLIC_RPCS;
  const errors: string[] = [];

  for (const rpcUrl of rpcList) {
    try {
      const report = await querySingleRpc(rpcUrl, contractAddress, walletAddress);
      reportCache.set(cacheKey, report);
      return { ok: true, data: report, fromCache: false };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(`${rpcUrl}: ${msg}`);
    }
  }

  return {
    ok: false,
    error: {
      kind: 'rpc_error',
      message: 'Não consegui consultar os servidores públicos da Sepolia agora. O saldo NÃO é zero — apenas não foi possível confirmar neste momento.',
      technicalDetails: errors.join(' | '),
      attemptedRpcs: [...rpcList],
    },
  };
}
