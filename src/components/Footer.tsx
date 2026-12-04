import { DEFAULT_SEPOLIA_CONTRACT, SEPOLIA_EXPLORER_BASE } from '../domain/sepoliaReader';

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#2C2924]/15 bg-[#FAF8F3] py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-bold text-ink">
            Cota Viva · Hacklab Glina 2026 (Desafio 05 — “O que é a minha cota, afinal?”)
          </p>
          <p>
            Cenário fictício, apenas demonstração. Não é recomendação de investimento nem oferta de produto real da Glina.
          </p>
          <p>
            Mascote Lina utilizada conforme o kit oficial do Hacklab Glina. Código próprio sob licença MIT.
          </p>
        </div>

        <div className="space-y-1 sm:text-right">
          <p className="font-mono text-[11px] text-muted">
            Sepolia (11155111) · Contrato: {DEFAULT_SEPOLIA_CONTRACT}
          </p>
          <a
            href={`${SEPOLIA_EXPLORER_BASE}/address/${DEFAULT_SEPOLIA_CONTRACT}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-semibold text-[#2C2924] underline decoration-[#8A6943]"
          >
            Abrir contrato no Etherscan Sepolia
          </a>
        </div>
      </div>
    </footer>
  );
}
