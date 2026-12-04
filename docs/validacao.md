# Validação Técnica, Segurança, Usabilidade com Leigos e Rede de Teste Sepolia

---

## 1. Aprendizados dos Testes com Usuários Leigos e Ajustes Aplicados

Durante os testes exploratórios realizados com usuários leigos sem experiência em criptoativos ou mercado financeiro, **4 problemas reais** foram reportados e corrigidos diretamente nesta entrega:

| Feedback reportado por usuários leigos | Correção implementada e verificada | Evidência no projeto |
| :--- | :--- | :--- |
| **1. "Não entendi o que é cota tokenizada nem o que ela faz"** | Inclusão da definição em 2 frases acima da dobra com a analogia do imóvel comprado em grupo, glossário clicável inline (`TermTooltip`) no primeiro uso de cada termo técnico e explicação na ordem *o que é → o que ganho → 3 passos → exemplo concreto*. | `src/components/Hero.tsx`, `src/components/TermTooltip.tsx`, Cena 1 do vídeo |
| **2. "Página com informação demais de uma vez causou confusão"** | Separação em 3 abas limpas (*Entenda em 1 min*, *Simular na prática*, *Verifique sua cota*), máximo de 1 mensagem e 1 CTA principal por tela e ocultação de cálculos detalhados, fronteira e tabela do oráculo dentro de `Accordion` fechados por padrão. | `src/components/Header.tsx`, `src/components/Accordion.tsx`, `MarinaJourney.tsx`, `VerifyQuotaSection.tsx` |
| **3. "Narração do vídeo com pausas irregulares e pouca suavidade"** | Roteiro reescrito com 1 ideia por frase, síntese neural frase a frase em ritmo calmo (`140 ppm`), corte limpo de silêncios nas pontas e pausas fiéis à pontuação portuguesa (`520–750 ms`) e mudanças de tópico (`~1,12 s`) via FFmpeg, com legendas sincronizadas por frase. | `video/src/audioTimeline.ts`, `video/src/subtitles.ts`, `docs/roteiro-video.md` |
| **4. "Faltavam testes completos de segurança e funcionamento E2E"** | Atualização de pacotes zerando vulnerabilidades (`npm audit` = `0`), criação de `validators.ts` + testes XSS/RPC, headers CSP/HSTS/XFO em `vercel.json`, endurecimento do ERC-20 (`_update`), teste E2E completo sem erros no console e verificação responsiva mobile (`375×812`) + desktop (`1440×900`). | `docs/seguranca.md`, `vercel.json`, `src/domain/validators.ts` |

---

## 2. Verificação Cruzada: App × Contrato Sepolia × Etherscan

Consulta ao vivo executada na **Ethereum Sepolia (`chainId: 11155111`)** contra o contrato `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` (`USDC`, `decimals = 6`), verificada na UI em produção no bloco **12271184**:

| Carteira de teste | Saldo lido no contrato (`balanceOf`) | Comportamento validado | Conferência no Etherscan Sepolia |
| :--- | :--- | :--- | :--- |
| **Carteira ativa** `0x33fb68441febc28da82142bcd7439fd06f72f292` | `0,000001` (`1` unidade mínima) | Exibe `12` eventos recentes traduzidos com link 1-clique *"Ver transação original"* | [Abrir no Etherscan](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0x33fb68441febc28da82142bcd7439fd06f72f292) |
| **Carteira zerada** `0x0000000000000000000000000000000000000505` | `0` (`0,000000`) | Confirma saldo zero sem exibir erro de consulta | [Abrir no Etherscan](https://sepolia.etherscan.io/token/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238?a=0x0000000000000000000000000000000000000505) |
| **Simular falha de rede** | Sem confirmação | Banner vermelho explícito: `ERRO DE CONSULTA RPC (NÃO É SALDO ZERO)` | Testado ponta a ponta em produção |

### Fallback de RPCs públicos permitido pela CSP (`vercel.json`)
1. `https://ethereum-sepolia-rpc.publicnode.com`
2. `https://sepolia.gateway.tenderly.co`
3. `https://eth-sepolia.api.onfinality.io/public`
4. `https://1rpc.io/sepolia`

---

## 3. Suíte Automatizada, Teste E2E e Responsividade

- **Testes unitários (`npm run test` — Vitest):** **4 arquivos, 13 testes passando (`100%`)**:
  - `quotaMath.test.ts` (4 testes): cálculo em `BigInt`, limites `R$ 100–50.000`, 3 cenários do Oráculo e formatação.
  - `validators.test.ts` (3 testes): sanitização numérica, remoção de `<script>` / controles em endereços e bloqueio de `javascript:`/`data:` em URLs.
  - `eventTranslator.test.ts` (3 testes): tradução de 5 tipos de evento, deduplicação, ordenação no mesmo bloco e reconciliação.
  - `sepoliaReader.test.ts` (3 testes): rejeição segura de endereço inválido, separação `rpc_error ≠ saldo zero` e contrato inválido.
- **Lint & Build:** `npm run lint` (`0` erros/warnings) e `npm run build` (`0` erros).
- **Fluxo ponta a ponta em produção (`https://cota-viva.vercel.app` via Edge CDP):** percorreu abertura → tooltip inline → emissão → transferência para Lucas → bloqueio com Carlos → resgate a `US$ 9,20` → leitura ao vivo da Sepolia → erro simulado → fronteira blockchain com **`0` erros de console** e **`0` exceções JS**, e **zero overflow horizontal** tanto em mobile (`375×812`: `scrollWidth === 375`) quanto em desktop (`1440×900`).

---

## 4. Auditoria Lighthouse e Cabeçalhos HTTP em Produção

- **URL pública:** `https://cota-viva.vercel.app` (HTTP `200 OK` em `/` e `/verifique`).
- **Headers de segurança ativos:** `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` e `Strict-Transport-Security`.
- **Auditoria Lighthouse (Microsoft Edge headless):** **Performance 98 · Acessibilidade 96 · Boas Práticas 100** *(com correção de contraste aplicada em seguida em `src/components/Hero.tsx` para atingir 100 em Acessibilidade — revalidada após o deploy final).*
