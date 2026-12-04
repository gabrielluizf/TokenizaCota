import { describe, expect, it } from 'vitest';
import {
  ChainEvent,
  ZERO_ADDRESS,
  deduplicateAndSortEvents,
  reconcileBalance,
  translateEvent,
} from '../eventTranslator';

const MARINA = '0x1111111111111111111111111111111111111111';
const LUCAS = '0x2222222222222222222222222222222222222222';
const CARLOS = '0x3333333333333333333333333333333333333333';

describe('eventTranslator e reconciliacao', () => {
  it('traduz emissao, transferencia enviada, recebida, resgate e bloqueio em portugues simples', () => {
    const base = {
      txHash: '0x' + 'a'.repeat(64),
      blockNumber: 100n,
      transactionIndex: 0,
      logIndex: 0,
      timestampSec: 1764781200,
    };

    const mint = translateEvent(
      { ...base, id: '1', from: ZERO_ADDRESS, to: MARINA, amountRaw: 100_000_000n, eventName: 'Transfer' },
      MARINA,
      6,
    );
    expect(mint.stampLabel).toBe('EMITIDA');
    expect(mint.headline).toContain('100,000000 cotas');
    expect(mint.explorerUrl).toContain('sepolia.etherscan.io/tx/');

    const sent = translateEvent(
      { ...base, id: '2', from: MARINA, to: LUCAS, amountRaw: 30_000_000n, eventName: 'Transfer' },
      MARINA,
      6,
    );
    expect(sent.stampLabel).toBe('TRANSFERIDA');

    const received = translateEvent(
      { ...base, id: '3', from: MARINA, to: LUCAS, amountRaw: 30_000_000n, eventName: 'Transfer' },
      LUCAS,
      6,
    );
    expect(received.stampLabel).toBe('RECEBIDA');

    const burn = translateEvent(
      { ...base, id: '4', from: MARINA, to: ZERO_ADDRESS, amountRaw: 70_000_000n, eventName: 'Transfer' },
      MARINA,
      6,
    );
    expect(burn.stampLabel).toBe('RESGATADA');

    const blocked = translateEvent(
      {
        ...base,
        id: '5',
        from: MARINA,
        to: CARLOS,
        amountRaw: 10_000_000n,
        eventName: 'TransferBlocked',
        reasonCode: 'RECIPIENT_KYC_PENDING',
      },
      MARINA,
      6,
    );
    expect(blocked.stampLabel).toBe('BARRADA');
    expect(blocked.subline).toContain('não concluiu a verificação de cadastro');
  });

  it('deduplica eventos repetidos e ordena corretamente eventos no mesmo bloco', () => {
    const txA = '0x' + '1'.repeat(64);
    const txB = '0x' + '2'.repeat(64);
    const events: ChainEvent[] = [
      { id: 'b', txHash: txB, blockNumber: 50n, transactionIndex: 2, logIndex: 0, from: MARINA, to: LUCAS, amountRaw: 10n, eventName: 'Transfer' },
      { id: 'a2', txHash: txA, blockNumber: 50n, transactionIndex: 0, logIndex: 3, from: ZERO_ADDRESS, to: MARINA, amountRaw: 50n, eventName: 'Transfer' },
      { id: 'dup', txHash: txA, blockNumber: 50n, transactionIndex: 0, logIndex: 3, from: ZERO_ADDRESS, to: MARINA, amountRaw: 50n, eventName: 'Transfer' },
      { id: 'a1', txHash: txA, blockNumber: 50n, transactionIndex: 0, logIndex: 1, from: ZERO_ADDRESS, to: MARINA, amountRaw: 20n, eventName: 'Transfer' },
    ];

    const sorted = deduplicateAndSortEvents(events);
    expect(sorted).toHaveLength(3);
    expect(sorted.map((e) => e.id)).toEqual(['a1', 'a2', 'b']);
  });

  it('reconcilia saldo batendo, saldo zerado e divergencia na janela', () => {
    const events: ChainEvent[] = [
      { id: '1', txHash: '0x1', blockNumber: 10n, transactionIndex: 0, logIndex: 0, from: ZERO_ADDRESS, to: MARINA, amountRaw: 98_320_000n, eventName: 'Transfer' },
      { id: '2', txHash: '0x2', blockNumber: 11n, transactionIndex: 0, logIndex: 0, from: MARINA, to: LUCAS, amountRaw: 30_000_000n, eventName: 'Transfer' },
    ];

    expect(reconcileBalance(68_320_000n, events, MARINA, 1n).status).toBe('match');
    expect(reconcileBalance(0n, [], CARLOS, 1n).status).toBe('empty_ok');
    expect(reconcileBalance(99_000_000n, events, MARINA, 1n).status).toBe('window_divergence');
  });
});
