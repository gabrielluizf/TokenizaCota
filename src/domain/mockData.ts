import { ChainEvent, TranslatedTimelineItem, reconcileBalance, translateEvent } from './eventTranslator';

export interface WalletPreset {
  id: 'active' | 'zero' | 'snapshot' | 'error';
  label: string;
  badge: string;
  description: string;
  address?: string;
  mode: 'live' | 'snapshot' | 'simulate_error';
}

export const WALLET_PRESETS: WalletPreset[] = [
  {
    id: 'active',
    label: 'Carteira ativa (Sepolia)',
    badge: 'Ao vivo',
    description: 'Carteira real na rede de teste Sepolia com saldo e historico de transferencias.',
    address: '0x33fb68441febc28da82142bcd7439fd06f72f292',
    mode: 'live',
  },
  {
    id: 'zero',
    label: 'Carteira zerada (Sepolia)',
    badge: 'Ao vivo',
    description: 'Carteira sem cotas e sem eventos, para mostrar saldo zero sem erro.',
    address: '0x0000000000000000000000000000000000000505',
    mode: 'live',
  },
  {
    id: 'snapshot',
    label: 'Ciclo da Marina (Snapshot)',
    badge: 'Exemplo local',
    description: 'Dados locais ficticios com emissao, transferencia, bloqueio e resgate.',
    address: '0xMarina0000000000000000000000000000000101',
    mode: 'snapshot',
  },
  {
    id: 'error',
    label: 'Simular falha de rede',
    badge: 'Teste de erro',
    description: 'Mostra como o sistema separa erro de consulta de saldo zero.',
    address: '0x33fb68441febc28da82142bcd7439fd06f72f292',
    mode: 'simulate_error',
  },
];

export interface OracleScenario {
  id: 'up' | 'flat' | 'down';
  label: string;
  priceUsdCents: bigint;
  tag: string;
  helper: string;
}

export const ORACLE_SCENARIOS: OracleScenario[] = [
  {
    id: 'up',
    label: 'Subiu para US$ 10,80',
    priceUsdCents: 1_080n,
    tag: '+8,0% no dia ficticio',
    helper: 'Os ativos da estrutura ficticia valorizaram em dolar.',
  },
  {
    id: 'flat',
    label: 'Manteve US$ 10,00',
    priceUsdCents: 1_000n,
    tag: '0,0% (mesmo valor da entrada)',
    helper: 'Mesmo se a cota nao variar, custos de entrada e saida afetam o liquido.',
  },
  {
    id: 'down',
    label: 'Caiu para US$ 9,20',
    priceUsdCents: 920n,
    tag: '-8,0% no dia ficticio',
    helper: 'O valor da cota tambem pode cair; tokenizar nao garante lucro.',
  },
];

export const ORACLE_HISTORY_SAMPLE = [
  { date: '01/12/2026', priceUsd: 'US$ 9,85', source: 'Oraculo Ficticio GDF' },
  { date: '02/12/2026', priceUsd: 'US$ 10,00', source: 'Oraculo Ficticio GDF' },
  { date: '03/12/2026', priceUsd: 'US$ 10,35', source: 'Oraculo Ficticio GDF' },
  { date: '04/12/2026', priceUsd: 'US$ 10,00', source: 'Oraculo Ficticio GDF' },
];

export const GLOSSARY_ONE_LINERS: { term: string; explanation: string }[] = [
  {
    term: 'Token / Cota tokenizada',
    explanation: 'E a mesma cota de um investimento, so que registrada em um livro digital publico para qualquer pessoa conferir.',
  },
  {
    term: 'Contrato inteligente',
    explanation: 'Um programa com regras publicas que emite, transfere e barra cotas automaticamente quando uma condicao falha.',
  },
  {
    term: 'Decimals (6 casas)',
    explanation: 'Divide 1 cota em 1.000.000 de pedacinhos para permitir fracoes exatas (1.000.000 unidades = 1,000000 cota).',
  },
  {
    term: 'Evento Transfer',
    explanation: 'Cada linha gravada no Livro Publico dizendo de quem saiu, para quem foi e quantas cotas mudaram de mao.',
  },
  {
    term: 'Rede de teste (Sepolia)',
    explanation: 'Uma copia gratuita da blockchain usada so para testes e aprendizado, sem dinheiro real.',
  },
  {
    term: 'Oraculo de preco',
    explanation: 'O mensageiro que publica quanto vale 1 cota no dia — mostra o preco informado, nao audita o lastro.',
  },
];

const SNAPSHOT_MARINA = '0xMarina0000000000000000000000000000000101';
const SNAPSHOT_LUCAS = '0xLucas00000000000000000000000000000000102';
const SNAPSHOT_CARLOS = '0xCarlos0000000000000000000000000000000103';
const ZERO = '0x0000000000000000000000000000000000000000';

export function buildMarinaSnapshotReport(): {
  walletAddress: string;
  contractAddress: string;
  balanceRaw: bigint;
  timeline: TranslatedTimelineItem[];
  reconciliationHeadline: string;
  reconciliationExplanation: string;
} {
  const baseTs = 1764781200; // 2025-12-03 exemplo fixo
  const events: ChainEvent[] = [
    {
      id: 'snapshot:1',
      txHash: 'Exemplo local (sem transacao real na Sepolia)',
      blockNumber: 7100001n,
      transactionIndex: 0,
      logIndex: 0,
      timestampSec: baseTs,
      from: ZERO,
      to: SNAPSHOT_MARINA,
      amountRaw: 98_320_000n,
      eventName: 'Transfer',
    },
    {
      id: 'snapshot:2',
      txHash: 'Exemplo local (sem transacao real na Sepolia)',
      blockNumber: 7100012n,
      transactionIndex: 1,
      logIndex: 0,
      timestampSec: baseTs + 3600,
      from: SNAPSHOT_MARINA,
      to: SNAPSHOT_LUCAS,
      amountRaw: 30_000_000n,
      eventName: 'Transfer',
    },
    {
      id: 'snapshot:3',
      txHash: 'Exemplo local (sem transacao real na Sepolia)',
      blockNumber: 7100024n,
      transactionIndex: 0,
      logIndex: 1,
      timestampSec: baseTs + 7200,
      from: SNAPSHOT_MARINA,
      to: SNAPSHOT_CARLOS,
      amountRaw: 10_000_000n,
      eventName: 'TransferBlocked',
      reasonCode: 'RECIPIENT_KYC_PENDING',
    },
    {
      id: 'snapshot:4',
      txHash: 'Exemplo local (sem transacao real na Sepolia)',
      blockNumber: 7100038n,
      transactionIndex: 0,
      logIndex: 0,
      timestampSec: baseTs + 10800,
      from: SNAPSHOT_MARINA,
      to: ZERO,
      amountRaw: 18_320_000n,
      eventName: 'Transfer',
    },
  ];

  const balanceRaw = 50_000_000n;
  const reconciliation = reconcileBalance(balanceRaw, events, SNAPSHOT_MARINA, 7100000n);
  const timeline = events
    .map((ev) => translateEvent(ev, SNAPSHOT_MARINA, 6, 'cota', 'cotas'))
    .reverse();

  return {
    walletAddress: SNAPSHOT_MARINA,
    contractAddress: 'Snapshot local ficticio (CotaVivaToken demo)',
    balanceRaw,
    timeline,
    reconciliationHeadline: reconciliation.headline,
    reconciliationExplanation: reconciliation.explanation,
  };
}
