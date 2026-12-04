export const QUOTA_DECIMALS = 6;
export const QUOTA_SCALE = 1_000_000n;
export const MIN_BRL_CENTS = 10_000n; // R$ 100,00
export const MAX_BRL_CENTS = 5_000_000n; // R$ 50.000,00

export interface QuotaParams {
  iofBps: bigint; // 38 = 0.38%
  spreadBps: bigint; // 100 = 1.00%
  fixedFeeBrlCents: bigint; // 1500 = R$ 15,00
  fxRateCentsPerUsd: bigint; // 500 = R$ 5,00 por US$ 1,00
  oraclePriceUsdCents: bigint; // 1000 = US$ 10,00 por cota
  exitFeeBrlCents: bigint; // 1500 = R$ 15,00 no resgate
}

export const DEFAULT_PARAMS: QuotaParams = {
  iofBps: 38n,
  spreadBps: 100n,
  fixedFeeBrlCents: 1_500n,
  fxRateCentsPerUsd: 500n,
  oraclePriceUsdCents: 1_000n,
  exitFeeBrlCents: 1_500n,
};

export interface IssuanceBreakdown {
  grossBrlCents: bigint;
  iofBrlCents: bigint;
  spreadBrlCents: bigint;
  fixedFeeBrlCents: bigint;
  netBrlCents: bigint;
  usdCents: bigint;
  quotasRaw: bigint;
  oraclePriceUsdCents: bigint;
  fxRateCentsPerUsd: bigint;
}

export interface RedemptionBreakdown {
  quotasRaw: bigint;
  oraclePriceUsdCents: bigint;
  fxRateCentsPerUsd: bigint;
  grossUsdCents: bigint;
  grossBrlCents: bigint;
  exitFeeBrlCents: bigint;
  netBrlCents: bigint;
  proportionalEntryBrlCents: bigint;
  deltaBrlCents: bigint;
}

/** Arredonda para o inteiro mais proximo (half-up) sobre divisao positiva de BigInt. */
export function divRoundHalfUp(numerator: bigint, denominator: bigint): bigint {
  if (denominator <= 0n) {
    throw new Error('Denominador deve ser positivo.');
  }
  if (numerator < 0n) {
    return -divRoundHalfUp(-numerator, denominator);
  }
  return (numerator + denominator / 2n) / denominator;
}

/** Converte entrada numerica em reais (ex.: 5000) para centavos inteiros com seguranca. */
export function brlToCents(brlAmount: number): bigint {
  if (!Number.isFinite(brlAmount) || brlAmount <= 0) {
    return 0n;
  }
  return BigInt(Math.round(brlAmount * 100));
}

/** Valida se o aporte esta dentro do intervalo didatico da demonstracao (R$ 100 a R$ 50.000). */
export function validateBrlAmountCents(brlCents: bigint): string | null {
  if (brlCents < MIN_BRL_CENTS) {
    return 'Digite pelo menos R$ 100,00 para simular a emissao.';
  }
  if (brlCents > MAX_BRL_CENTS) {
    return 'Nesta demonstracao o limite por simulacao e de R$ 50.000,00.';
  }
  return null;
}

/**
 * Calcula passo a passo: Reais -> custos ficticios -> Dolares -> Cotas (6 decimais).
 * Cenario base (R$ 5.000,00):
 *  - IOF 0,38% = R$ 19,00 | Spread 1,00% = R$ 50,00 | Tarifa fixa = R$ 15,00
 *  - Liquido = R$ 4.916,00 -> Cambio R$ 5,00/USD = US$ 983,20 -> Preco US$ 10,00 = 98,320000 cotas.
 */
export function calculateIssuance(
  grossBrlCents: bigint,
  params: QuotaParams = DEFAULT_PARAMS,
): IssuanceBreakdown {
  const iofBrlCents = divRoundHalfUp(grossBrlCents * params.iofBps, 10_000n);
  const spreadBrlCents = divRoundHalfUp(grossBrlCents * params.spreadBps, 10_000n);
  const fixedFeeBrlCents = params.fixedFeeBrlCents;
  const rawNetBrl = grossBrlCents - iofBrlCents - spreadBrlCents - fixedFeeBrlCents;
  const netBrlCents = rawNetBrl > 0n ? rawNetBrl : 0n;

  // netBrlCents / fxRateCentsPerUsd resulta em USD inteiros; * 100 converte para centavos de USD
  const usdCents = divRoundHalfUp(netBrlCents * 100n, params.fxRateCentsPerUsd);

  // quotasRaw = (usdCents * 1_000_000) / oraclePriceUsdCents (truncado para baixo para nao emitir acima do pago)
  const quotasRaw = (usdCents * QUOTA_SCALE) / params.oraclePriceUsdCents;

  return {
    grossBrlCents,
    iofBrlCents,
    spreadBrlCents,
    fixedFeeBrlCents,
    netBrlCents,
    usdCents,
    quotasRaw,
    oraclePriceUsdCents: params.oraclePriceUsdCents,
    fxRateCentsPerUsd: params.fxRateCentsPerUsd,
  };
}

/** Calcula o resgate de cotas para dolares e reais no preco ficticio escolhido do Oraculo. */
export function calculateRedemption(
  quotasRaw: bigint,
  oraclePriceUsdCents: bigint,
  fxRateCentsPerUsd: bigint,
  exitFeeBrlCents: bigint,
  proportionalEntryBrlCents: bigint,
): RedemptionBreakdown {
  const grossUsdCents = divRoundHalfUp(quotasRaw * oraclePriceUsdCents, QUOTA_SCALE);
  const grossBrlCents = divRoundHalfUp(grossUsdCents * fxRateCentsPerUsd, 100n);
  const netBrlCents = grossBrlCents > exitFeeBrlCents ? grossBrlCents - exitFeeBrlCents : 0n;
  const deltaBrlCents = netBrlCents - proportionalEntryBrlCents;

  return {
    quotasRaw,
    oraclePriceUsdCents,
    fxRateCentsPerUsd,
    grossUsdCents,
    grossBrlCents,
    exitFeeBrlCents,
    netBrlCents,
    proportionalEntryBrlCents,
    deltaBrlCents,
  };
}

export function formatBrl(cents: bigint): string {
  const negative = cents < 0n;
  const abs = negative ? -cents : cents;
  const reais = abs / 100n;
  const rem = Number(abs % 100n);
  const intPart = reais.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const decPart = rem.toString().padStart(2, '0');
  return `${negative ? '-' : ''}R$ ${intPart},${decPart}`;
}

export function formatUsd(cents: bigint): string {
  const negative = cents < 0n;
  const abs = negative ? -cents : cents;
  const dollars = abs / 100n;
  const rem = Number(abs % 100n);
  const intPart = dollars.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const decPart = rem.toString().padStart(2, '0');
  return `${negative ? '-' : ''}US$ ${intPart},${decPart}`;
}

export function formatQuotaUnits(raw: bigint, decimals = QUOTA_DECIMALS, fractionDigits = 6): string {
  const scale = 10n ** BigInt(decimals);
  const negative = raw < 0n;
  const abs = negative ? -raw : raw;
  const whole = abs / scale;
  const frac = (abs % scale).toString().padStart(decimals, '0').slice(0, fractionDigits);
  const wholeFormatted = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${negative ? '-' : ''}${wholeFormatted},${frac}`;
}

export function formatRawUnits(raw: bigint): string {
  return raw.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
