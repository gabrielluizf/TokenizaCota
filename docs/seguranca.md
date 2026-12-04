# Auditoria de Segurança e Funcionamento — **Cota Viva** (Hacklab Glina 2026)

> Documento gerado após o endurecimento de segurança (Fase 2) e validação em produção sobre `https://cota-viva.vercel.app` em **04/12/2026**.

---

## 1. Mapeamento OWASP Top 10 & Controles Aplicados

| Controle / Risco | Situação | Implementação e Evidência |
| :--- | :---: | :--- |
| **A01 · Controle de acesso e regras no contrato** | Mitigado | Aplicativo web é 100% client-side e somente leitura (zero login/sessão/painel admin). Em `contracts/CotaVivaToken.sol`, a função `_update()` (OpenZeppelin v5) impõe `approvedInvestor` e `jurisdictionBlocked` inclusive em `transfer()`/`transferFrom()`, com guards `ZeroAddress` e `ZeroAmount`. |
| **A03 · Injeção e XSS (Cross-Site Scripting)** | Mitigado | Zero uso de `dangerouslySetInnerHTML`, `innerHTML` ou `eval`. Toda entrada do usuário passa por `sanitizeNumericString()` e `sanitizeWalletAddress()` (`src/domain/validators.ts`), e todo link externo passa por `buildSafeExplorerTxUrl()` / `isSafeHttpsUrl()` (rejeitando `javascript:`, `data:` e `http:`). |
| **A05 · Cabeçalhos de Segurança HTTP & CSP** | Ativo em produção | `vercel.json` configura `Content-Security-Policy` restritiva (scripts apenas `'self'`; conexões limitadas aos 4 RPCs públicos da Sepolia; `object-src 'none'`; `frame-ancestors 'none'`), além de `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` e `Strict-Transport-Security`. |
| **A06 · Componentes Vulneráveis e Licenças** | 0 vulnerabilidades no app | `npm audit` na raiz reportou **0 vulnerabilidades** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0` em 242 pacotes) após atualização do `vite`, `@vitejs/plugin-react`, `vitest` e `viem`. Inventário completo confirma **0 dependências copyleft** (`docs/licencas.md`). |
| **Segredos e Privacidade (LGPD)** | Verificado | Busca no código-fonte e histórico completo do Git (`git log --all -S PRIVATE_KEY`) confirma ausência total de chaves privadas ou tokens. `.env.example` lista apenas variáveis públicas não sensíveis (`VITE_SEPOLIA_CONTRACT_ADDRESS`, `VITE_SEPOLIA_START_BLOCK`). O app não coleta dados pessoais, cookies nem analytics. |
| **Reentrância e Imutabilidade Financeira** | Mitigado | Cálculos financeiros rodam em inteiros `bigint` exatos (`src/domain/quotaMath.ts`). No contrato didático `CotaVivaToken.sol`, nenhuma operação realiza chamadas externas antes ou depois de atualizar saldos (imune a reentrância), sendo destinado exclusivamente à rede de teste Sepolia com dados fictícios. |

---

## 2. Observação sobre Dependências Isoladas de Vídeo (`video/`)

- A pasta `video/` contém apenas a ferramenta local de produção do vídeo pitch (`Remotion 4.0.548`) e **não** faz parte do pacote publicado na Vercel (`package.json` da raiz) nem do código executado no navegador do usuário.
- No `video/` isolado, `npm audit` reporta alertas exclusivamente em ferramentas de build/CLI de desenvolvimento local (`@remotion/cli`, `esbuild`, `vite`, `ws`), sem impacto sobre a aplicação web em produção.

---

## 3. Evidências Executadas

1. **Testes unitários e segurança (`vitest`):** `4` suítes / `13` testes passando, incluindo payloads `<script>alert(1)</script>`, `javascript:alert(1)`, endereços malformados e simulação de erro RPC (`src/domain/__tests__/validators.test.ts` e `sepoliaReader.test.ts`).
2. **Headers ao vivo (`curl.exe -sSI https://cota-viva.vercel.app`):** `HTTP/1.1 200 OK` exibindo `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` e `Strict-Transport-Security`.
3. **Teste ponta a ponta (Edge headless CDP):** jornada completa da aba *"Entenda em 1 min"* até *"Verifique sua cota"* executada com `0` erros de console, `0` exceções JS e zero overflow horizontal no mobile (`375×812`) e desktop (`1440×900`).
