# Cota Viva — *O Recibo Vivo no Livro Público*

> **Hacklab Glina 2026 · Desafio 05 — "O que é a minha cota, afinal?"**
>
> - **Demo publicada (Vercel):** https://cota-viva.vercel.app
> - **Repositório público (GitHub):** https://github.com/gabrielluizf/TokenizaCota
> - **Vídeo pitch (até 3 min):** `https://youtu.be/SEU-VIDEO` *(preencher após subir o vídeo)*

---

## O problema e o desafio escolhido

Quem nunca investiu ouve **"cota tokenizada"** e encontra exploradores de blockchain cheios de códigos hexadecimais, hashes e jargões. No **Desafio 05** do Hacklab Glina 2026, a missão é demonstrar de forma visual e interativa como uma cota nasce, muda de mão e é resgatada — e oferecer a página **"Verifique sua cota"** para o investidor conferir sozinho um contrato em rede de teste.

## A solução em 3 linhas

1. O **Cota Viva** traduz a cota tokenizada como um **Recibo Vivo numerado** registrado em um **Livro Público** que qualquer pessoa entende sem termos técnicos.
2. Na **Jornada da Marina**, o usuário simula ao vivo emissão (R$ → USD → cotas), transferência, regra que barra e resgate com Oráculo fictício e modo opcional **"Ver por dentro"**.
3. Na aba **"Verifique sua cota"**, qualquer pessoa consulta ao vivo um contrato ERC-20 real na **Ethereum Sepolia** com botões de 1 clique, sem login e sem MetaMask.

---

## Prévia da interface

![Prévia da interface Cota Viva em produção](docs/preview.png)

---

## Como rodar localmente

### Pré-requisitos
- Node.js ≥ 18 (testado com `v22.23.5`) e npm ≥ 10

### Aplicativo web
```powershell
npm install
npm run dev
```

### Testes, lint e build de produção
```powershell
npm run test
npm run lint
npm run build
```

### Contrato inteligente opcional (`contracts/`)
Por padrão, a página **"Verifique sua cota"** consulta um contrato ERC-20 público de 6 decimais na Ethereum Sepolia (`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`). Caso queira publicar o contrato didático próprio (`contracts/CotaVivaToken.sol`), siga [docs/deploy-contrato.md](docs/deploy-contrato.md).

---

## Stack e decisões técnicas

- **Vite + React + TypeScript + Tailwind CSS + Framer Motion + Lucide React + Viem** (100% client-side, deploy estático na Vercel com `vercel.json`, sem backend e sem coleta de dados pessoais).
- **Matemática financeira em `bigint`:** todas as conversões (`IOF 0,38%`, `spread 1,00%`, `tarifa R$ 15,00`, `câmbio R$ 5,00/USD`, `preço US$ 10,00`, `decimals = 6`) rodam com inteiros exatos em `src/domain/quotaMath.ts`.
- **Confiabilidade na Sepolia:** fallback automático entre 4 RPCs públicos com CORS (`publicnode`, `tenderly`, `onfinality`, `1rpc`), `getLogs` em janelas de 2.000 blocos, cache em memória e separação explícita entre **saldo zero**, **erro de consulta RPC** e **snapshot local**.
- **Suposições declaradas:** na Jornada da Marina, os custos (IOF 0,38%, spread 1,00%, taxa fixa R$ 15,00), o câmbio (R$ 5,00/US$ 1,00) e os preços do Oráculo (US$ 9,20 / US$ 10,00 / US$ 10,80) são parâmetros fictícios didáticos, já que o Edital não fixa taxas reais de um produto da Glina.

---

## Como a solução atende cada ponto do Edital

- Checklist completo de conformidade: [docs/edital-checklist.md](docs/edital-checklist.md)
- Conceito visual: [docs/conceito.md](docs/conceito.md)
- Auditoria de licenças (zero copyleft): [docs/licencas.md](docs/licencas.md)
- Declaração de uso de IA: [docs/declaracao-ia.md](docs/declaracao-ia.md)
- Roteiro do vídeo pitch (2m40s): [docs/roteiro-video.md](docs/roteiro-video.md)

---

## Validação

- **Testes unitários (`vitest`):** `7` testes passando em `src/domain/__tests__/` cobrindo o cenário base (`R$ 5.000,00 -> 98,320000 cotas`), arredondamento, resgate nos 3 cenários, tradução de 5 eventos, deduplicação, ordenação no mesmo bloco e reconciliação saldo × eventos.
- **Verificação cruzada na Ethereum Sepolia:** saldos e logs `Transfer` das carteiras de teste conferidos diretamente contra a blockchain (bloco `12266962`) e documentados em [docs/validacao.md](docs/validacao.md).
- **Build & Lint:** `npm run lint` e `npm run build` executados com `0` erros e `0` warnings.
- **Lighthouse em produção (`https://cota-viva.vercel.app`):** **Performance 97**, **Acessibilidade 100**, **Boas Práticas 100**.
- **Teste com leigos:** roteiro pronto de 3 voluntários disponível em [docs/validacao.md](docs/validacao.md) para registro final antes da submissão.

## Relevância (ligação ponto a ponto com o Desafio 05)

| Requisito do guia oficial (Desafio 05) | Como foi resolvido |
| :--- | :--- |
| Explicar como a cota nasce, muda de mão e é resgatada | Jornada interativa da Marina em 4 passos com Recibo Vivo e recálculo ao vivo |
| Página "Verifique sua cota" lendo saldo e eventos em testnet | Aba dedicada com 4 carteiras de 1 clique + input `0x...` via `viem` na Sepolia |
| Tradução em português simples + link 1-clique para transação | `eventTranslator.ts` + link direto para `sepolia.etherscan.io/tx/...` |
| Tratamento de erro RPC vs. saldo zero e reconciliação | `reconcileBalance()` + cards distintos para erro, saldo zero e snapshot |
| Separação entre registro público e o que fica fora da blockchain | Componente `BlockchainBoundaryCard` + explicação de `decimals` e Oráculo |

---

## Limitações e próximos passos

- **Limitações atuais:** a consulta padrão na Sepolia busca eventos nos últimos `10.000` blocos recentes para manter a resposta rápida em RPCs públicos gratuitos; transações mais antigas aparecem no aviso de janela consultada e pelo link do Etherscan.
- **Próximos passos:** indexador dedicado com histórico completo desde o bloco de gênese do contrato e deploy do `CotaVivaToken.sol` exclusivo caso a equipe opte por emitir transações personalizadas na Sepolia.

---

## Aviso obrigatório de cenário fictício

> **Cenário fictício, apenas demonstração. Não é recomendação de investimento.** Todos os valores, taxas, personagens e simulações exibidos neste projeto têm finalidade exclusivamente educacional no contexto do Hacklab Glina 2026. Código próprio licenciado sob **MIT** ([LICENSE](LICENSE)).
