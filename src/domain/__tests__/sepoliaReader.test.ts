import { describe, expect, it } from 'vitest';
import { fetchWalletQuotaReport } from '../sepoliaReader';

describe('sepoliaReader (tratamento seguro de endereços e erro RPC ≠ saldo zero)', () => {
  it('rejeita endereço inválido com kind=invalid_address antes de chamar a rede', async () => {
    const res = await fetchWalletQuotaReport('<script>alert(1)</script>');
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.kind).toBe('invalid_address');
      expect(res.error.attemptedRpcs).toHaveLength(0);
    }
  });

  it('separa falha de rede simulada de saldo zero (kind=rpc_error)', async () => {
    const res = await fetchWalletQuotaReport('0x33fb68441febc28da82142bcd7439fd06f72f292', {
      simulateNetworkFailure: true,
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.kind).toBe('rpc_error');
      expect(res.error.message).toContain('não significa que o saldo seja zero');
    }
  });

  it('rejeita contrato inválido com segurança sem lançar exceção', async () => {
    const res = await fetchWalletQuotaReport('0x33fb68441febc28da82142bcd7439fd06f72f292', {
      contractAddress: '0xinvalid',
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error.kind).toBe('rpc_error');
    }
  });
});
