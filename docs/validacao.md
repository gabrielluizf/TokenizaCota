# Validação Técnica, Verificação Cruzada (Sepolia) e Roteiro com Leigos

---

## 1. Verificação Cruzada: App × Contrato Sepolia × Etherscan

Consulta executada diretamente na **Ethereum Sepolia (`chainId: 11155111`)** em **04/12/2026**, usando `viem` contra o contrato `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` (`USDC`, `decimals = 6`) no bloco **12266962**, via `https://ethereum-sepolia-rpc.publicnode.com`:

| Carteira de teste | Saldo lido no contrato (`balanceOf`) | Eventos recentes (janela 10.000 blocos) | Última transação verificada | Conferência no Etherscan Sepolia |
| :--- | :--- | :--- | :--- | :--- |
| **Carteira ativa** `0x33fb68441febc28da82142bcd7439fd06f72f292` | `1` unidade mínima (`0,000001` com 6 decimais) | `210` eventos `Transfer` | `0x4e7e440642d54296eb5eb867f9d197d157131ecc1b0aea6c9b64650d26d8bdc9` | [Abrir no Etherscan](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0x33fb68441febc28da82142bcd7439fd06f72f292) |
| **Carteira zerada** `0x0000000000000000000000000000000000000505` | `0` (`0,000000`) | `0` eventos `Transfer` | — | [Abrir no Etherscan](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0x0000000000000000000000000000000000000505) |

### Fallback de RPCs públicos testado (HTTP 200 + `Access-Control-Allow-Origin: *`)
1. `https://ethereum-sepolia-rpc.publicnode.com` — OK (200)
2. `https://sepolia.gateway.tenderly.co` — OK (200)
3. `https://eth-sepolia.api.onfinality.io/public` — OK (200)
4. `https://1rpc.io/sepolia` — OK (200)

---

## 2. Suíte de Testes Automatizados e Qualidade

- **Testes unitários (`npm run test` — Vitest):** `2` arquivos, `7` testes passando (`quotaMath.test.ts` cobrindo cenário base `R$ 5.000 -> 98,320000 cotas`, limites, resgate nos 3 preços; `eventTranslator.test.ts` cobrindo tradução dos 5 tipos de evento, deduplicação, ordenação no mesmo bloco e reconciliação).
- **Lint (`npm run lint` — ESLint):** `0` erros, `0` warnings.
- **Build (`npm run build` — `tsc -b && vite build`):** concluído com `0` erros.

---

## 3. Roteiro de Teste de Usabilidade com 3 Pessoas Leigas (para preencher antes da submissão)

> **Regra do roteiro:** peça para a pessoa usar a demo publicada **sem ajuda** enquanto compartilha a tela (ou ao seu lado). Cronometre e anote onde hesitou — isso fortalece os critérios **Validação** e **Apresentação**.

### Tarefas para cada participante
1. **Entendimento em 10 segundos:** olhar a tela inicial e dizer com as próprias palavras o que o site faz.
2. **Simulação completa (Jornada da Marina):** alterar o valor para `R$ 5.000`, emitir o Recibo Vivo, transferir `30` cotas para Lucas, testar o bloqueio com Carlos e resgatar no Passo 4.
3. **Pergunta de compreensão (antes e depois):** *"Se o registro na blockchain existe, isso garante que o investimento nunca dá prejuízo?"* *(Resposta esperada após usar o app: Não; o registro mostra quem é dono e a história das cotas, mas o valor sobe e cai e não garante lastro sozinho.)*
4. **Conferência real ("Verifique sua cota"):** clicar na carteira ativa da Sepolia, abrir 1 transação no Etherscan e testar a diferença entre carteira zerada e falha de rede.

### Tabela de Resultados (preencher após aplicar com 3 voluntários anônimos)

| Participante | Perfil (sem jargão técnico?) | Tempo total | Conseguiu explicar o ciclo sem ajuda? | Dificuldade observada / Ajuste feito |
| :--- | :--- | :--- | :--- | :--- |
| **P01** | *(preencher)* | *(preencher)* | *(Sim / Parcial / Não)* | *(preencher)* |
| **P02** | *(preencher)* | *(preencher)* | *(Sim / Parcial / Não)* | *(preencher)* |
| **P03** | *(preencher)* | *(preencher)* | *(Sim / Parcial / Não)* | *(preencher)* |

---

## 4. Auditoria Lighthouse e Verificação em Produção (Vercel)

- **URL pública:** `https://cota-viva.vercel.app`
- **Verificação HTTP (sem login / sem proteção SSO):**
  - `GET https://cota-viva.vercel.app/` -> `HTTP/1.1 200 OK`
  - `GET https://cota-viva.vercel.app/verifique` (rewrite SPA) -> `HTTP/1.1 200 OK`
- **Auditoria Lighthouse executada contra `https://cota-viva.vercel.app` (04/12/2026, Microsoft Edge headless):**

| Categoria | Meta do Edital/Projeto | Score obtido |
| :--- | :---: | :---: |
| **Performance** | ≥ 90 | **97** |
| **Acessibilidade** | ≥ 90 | **100** |
| **Boas Práticas** | ≥ 90 | **100** |
