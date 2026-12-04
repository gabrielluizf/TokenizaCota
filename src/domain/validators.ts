const ETH_ADDRESS_REGEX = /^0x[0-9a-fA-F]{40}$/;
const TX_HASH_REGEX = /^0x[0-9a-fA-F]{64}$/;

export const TRUSTED_EXPLORER_ORIGIN = 'https://sepolia.etherscan.io';

/**
 * Sanitiza entrada numerica mantendo apenas digitos e no maximo um separador decimal.
 * Previne injecao de caracteres estranhos e limites absurdos no estado do simulador.
 */
export function sanitizeNumericString(raw: string, maxLength = 12): string {
  const cleaned = raw.replace(/[^0-9.,]/g, '').slice(0, maxLength);
  let seenDecimal = false;
  let result = '';

  for (const ch of cleaned) {
    if (ch === '.' || ch === ',') {
      if (seenDecimal) continue;
      seenDecimal = true;
      result += ch;
    } else {
      result += ch;
    }
  }

  return result;
}

/**
 * Remove caracteres de controle e espacos de entradas de endereco 0x antes de validar na Viem.
 */
export function sanitizeWalletAddress(raw: string): string {
  const withoutControls = Array.from(raw)
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code >= 32 && code !== 127;
    })
    .join('');

  return withoutControls.replace(/[\s<>'"`]/g, '').slice(0, 66);
}

export function isSafeAddress(address: string): boolean {
  return ETH_ADDRESS_REGEX.test(address.trim());
}

export function isSafeTxHash(txHash: string): boolean {
  return TX_HASH_REGEX.test(txHash.trim());
}

/**
 * Garante URL estritamente HTTPS, rejeitando esquemas inseguros (javascript:, data:, http:).
 */
export function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    return parsed.protocol === 'https:' && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

/**
 * Monta link seguro para transacao no Etherscan Sepolia com regex estrita no hash.
 */
export function buildSafeExplorerTxUrl(
  txHash: string,
  explorerBaseUrl: string = TRUSTED_EXPLORER_ORIGIN,
): string | undefined {
  const cleanHash = txHash.trim();
  if (!isSafeTxHash(cleanHash)) return undefined;
  const cleanBase = explorerBaseUrl.replace(/\/+$/, '');
  if (!isSafeHttpsUrl(cleanBase)) return undefined;
  return `${cleanBase}/tx/${cleanHash}`;
}

/**
 * Monta link seguro para contrato ou carteira no explorador de blocos.
 */
export function buildSafeExplorerAddressUrl(
  address: string,
  explorerBaseUrl: string = TRUSTED_EXPLORER_ORIGIN,
  tokenAddress?: string,
): string | undefined {
  const cleanAddr = address.trim();
  if (!isSafeAddress(cleanAddr)) return undefined;
  const cleanBase = explorerBaseUrl.replace(/\/+$/, '');
  if (!isSafeHttpsUrl(cleanBase)) return undefined;

  if (tokenAddress && isSafeAddress(tokenAddress)) {
    return `${cleanBase}/token/${tokenAddress.trim()}?a=${cleanAddr}`;
  }
  return `${cleanBase}/address/${cleanAddr}`;
}
