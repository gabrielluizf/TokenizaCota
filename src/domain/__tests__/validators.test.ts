import { describe, expect, it } from 'vitest';
import {
  buildSafeExplorerAddressUrl,
  buildSafeExplorerTxUrl,
  isSafeAddress,
  isSafeHttpsUrl,
  isSafeTxHash,
  sanitizeNumericString,
  sanitizeWalletAddress,
} from '../validators';

describe('validators (sanitização de entradas e prevenção de XSS/injeção)', () => {
  it('sanitiza entradas numéricas removendo scripts, letras e múltiplos decimais', () => {
    expect(sanitizeNumericString('<script>alert(1)</script>5000')).toBe('15000');
    expect(sanitizeNumericString('5.000,75.99')).toBe('5.0007599');
    expect(sanitizeNumericString('30,50cotas')).toBe('30,50');
    expect(sanitizeNumericString('abc---')).toBe('');
  });

  it('sanitiza endereços de carteira removendo espaços, quebras e caracteres HTML', () => {
    expect(sanitizeWalletAddress('  0x33fb68441febc28da82142bcd7439fd06f72f292 \n ')).toBe(
      '0x33fb68441febc28da82142bcd7439fd06f72f292',
    );
    expect(sanitizeWalletAddress('<img src=x onerror=alert(1)>0x123')).toBe('imgsrc=xonerror=alert(1)0x123');
    expect(isSafeAddress('<script>')).toBe(false);
    expect(isSafeAddress('0x33fb68441febc28da82142bcd7439fd06f72f292')).toBe(true);
  });

  it('bloqueia esquemas javascript:, data: e hashes inválidos em links externos', () => {
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpsUrl('http://sepolia.etherscan.io')).toBe(false);
    expect(isSafeHttpsUrl('https://sepolia.etherscan.io')).toBe(true);

    const validTx = '0x' + 'a'.repeat(64);
    expect(isSafeTxHash(validTx)).toBe(true);
    expect(buildSafeExplorerTxUrl(validTx)).toBe(`https://sepolia.etherscan.io/tx/${validTx}`);
    expect(buildSafeExplorerTxUrl(validTx, 'javascript:alert(1)')).toBeUndefined();
    expect(buildSafeExplorerTxUrl('0x123?<script>')).toBeUndefined();

    const validAddr = '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238';
    expect(buildSafeExplorerAddressUrl(validAddr)).toBe(
      `https://sepolia.etherscan.io/address/${validAddr}`,
    );
    expect(buildSafeExplorerAddressUrl('not-an-address')).toBeUndefined();
  });
});
