import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PARAMS,
  brlToCents,
  calculateIssuance,
  calculateRedemption,
  formatBrl,
  formatQuotaUnits,
  formatUsd,
  validateBrlAmountCents,
} from '../quotaMath';

describe('quotaMath (calculo com BigInt e 6 decimais)', () => {
  it('calcula o cenario base exato: R$ 5.000,00 -> 98,320000 cotas', () => {
    const res = calculateIssuance(500_000n, DEFAULT_PARAMS);

    expect(res.iofBrlCents).toBe(1_900n); // R$ 19,00
    expect(res.spreadBrlCents).toBe(5_000n); // R$ 50,00
    expect(res.fixedFeeBrlCents).toBe(1_500n); // R$ 15,00
    expect(res.netBrlCents).toBe(491_600n); // R$ 4.916,00
    expect(res.usdCents).toBe(98_320n); // US$ 983,20
    expect(res.quotasRaw).toBe(98_320_000n); // 98,320000 cotas
    expect(formatQuotaUnits(res.quotasRaw)).toBe('98,320000');
  });

  it('valida limites de aporte entre R$ 100 e R$ 50.000', () => {
    expect(validateBrlAmountCents(9_900n)).not.toBeNull();
    expect(validateBrlAmountCents(10_000n)).toBeNull();
    expect(validateBrlAmountCents(5_000_000n)).toBeNull();
    expect(validateBrlAmountCents(5_000_100n)).not.toBeNull();
  });

  it('calcula resgate para cenarios de alta, estabilidade e queda no oraculo', () => {
    const quotas = 68_320_000n; // 68,320000 cotas restantes apos transferir 30 para Lucas
    const proportionalCost = 347_426n;

    const up = calculateRedemption(quotas, 1_080n, 500n, 1_500n, proportionalCost);
    expect(up.grossUsdCents).toBe(73_786n); // 68.32 * 10.80 = 737.856 -> 737.86
    expect(up.netBrlCents).toBe(367_430n);
    expect(up.deltaBrlCents).toBeGreaterThan(0n);

    const flat = calculateRedemption(quotas, 1_000n, 500n, 1_500n, proportionalCost);
    expect(flat.grossUsdCents).toBe(68_320n);
    expect(flat.netBrlCents).toBe(340_100n);

    const down = calculateRedemption(quotas, 920n, 500n, 1_500n, proportionalCost);
    expect(down.grossUsdCents).toBe(62_854n);
    expect(down.deltaBrlCents).toBeLessThan(0n);
  });

  it('formata valores em reais, dolares e cotas sem perda de precisao', () => {
    expect(brlToCents(5000)).toBe(500_000n);
    expect(formatBrl(491_600n)).toBe('R$ 4.916,00');
    expect(formatUsd(98_320n)).toBe('US$ 98,320'.replace('98,320', '983,20'));
    expect(formatQuotaUnits(1_000_000n)).toBe('1,000000');
  });
});
