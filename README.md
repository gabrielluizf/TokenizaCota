# Cota Viva — *O Recibo Vivo no Livro Público*

> **Hacklab Glina 2026 · Desafio 05 — "O que é a minha cota, afinal?"**
>
> - **Demo publicada (Vercel):** https://cota-viva.vercel.app
> - **Repositório público (GitHub):** https://github.com/gabrielluizf/TokenizaCota
> - **Capa do time (1920×1080 · 16:9):** [docs/capa-time.png](docs/capa-time.png)
> - **Vídeo pitch (2m19s, H.264 + AAC):** `video/out/hacklab-glina-cota-viva.mp4` *(subir link público no YouTube/Drive no campo `(iii)` da submissão)*

---

## O que é uma cota tokenizada? (em 2 frases)

> **Cota** é a sua fatia de um investimento dividido entre várias pessoas — como um pedaço igual de um imóvel comprado em grupo. **Cota tokenizada** é essa mesma fatia registrada como um **recibo digital numerado** em um cartório público na internet, onde você mesmo confere o que é seu sem depender de ninguém.

---

## A solução na ordem certa (0 jargão na primeira tela)

1. **Entenda em 1 min (página inicial):** responde acima da dobra *o que é → o que você ganha → como funciona em 3 passos → exemplo concreto com a Marina*, com glossário clicável (`TermTooltip`) para termos técnicos e divulgação progressiva (`Accordion`).
2. **Simular na prática (Jornada da Marina em 4 etapas):** você altera o valor em reais (`R$ 5.000,00`), vê taxas fictícias descontadas (`-R$ 84,00`), emite `98,320000 cotas` (`EMITIDA`), envia `30` para Lucas (`TRANSFERIDA`), testa o bloqueio para Carlos (`BARRADA`) e resgata a `US$ 9,20` (`R$ 3.127,70` líquidos — `RESGATADA`).
3. **Verifique sua cota (Sepolia ao vivo):** consulta gratuita e sem MetaMask o contrato ERC-20 `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` na Ethereum Sepolia com **4 botões de 1 clique**, traduz cada registro em português simples, gera link 1-clique para o Etherscan e separa **erro de rede** de **saldo zero**.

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
Por padrão, a página **"Verifique sua cota"** consulta o contrato público de 6 decimais na Ethereum Sepolia (`0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238`). Veja `.env.example` para sobrescrever por variáveis públicas opcionais ou siga [docs/deploy-contrato.md](docs/deploy-contrato.md) para publicar `contracts/CotaVivaToken.sol` (já endurecido com `_update()` e guards `ZeroAddress`/`ZeroAmount`).

---

## Decisões de Arquitetura e Segurança

- **100% client-side e zero coleta de dados:** Vite + React 18 + TypeScript + Tailwind CSS + Framer Motion + Viem, com deploy estático na Vercel (`vercel.json`). Nenhuma chave privada, cookie, login ou dado pessoal circula pela aplicação.
- **Matemática financeira em `bigint`:** `IOF 0,38%`, `spread 1,00%`, `tarifa R$ 15,00`, `câmbio R$ 5,00/USD`, `preço US$ 10,00` e `decimals = 6` (`1.000.000` unidades = `1,000000 cota`) operam sem erro de ponto flutuante (`src/domain/quotaMath.ts`).
- **Sanitização, CSP e dependências auditadas:** entradas validadas em `src/domain/validators.ts`, cabeçalhos de segurança (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) em `vercel.json`, `0` vulnerabilidades no `npm audit` da raiz e `0` dependências copyleft. Veja o relatório completo em [docs/seguranca.md](docs/seguranca.md).

---

## Documentação e Conformidade com o Edital

- Matriz completa de conformidade: [docs/matriz-conformidade.md](docs/matriz-conformidade.md)
- Checklist do Edital v2: [docs/edital-checklist.md](docs/edital-checklist.md)
- Relatório de segurança: [docs/seguranca.md](docs/seguranca.md)
- Validação técnica e testes com leigos: [docs/validacao.md](docs/validacao.md)
- Auditoria de licenças (0 copyleft): [docs/licencas.md](docs/licencas.md)
- Declaração de uso de IA: [docs/declaracao-ia.md](docs/declaracao-ia.md)
- Roteiro do vídeo pitch: [docs/roteiro-video.md](docs/roteiro-video.md)
- Textos prontos para submissão: [docs/submissao-plataforma.md](docs/submissao-plataforma.md)

---

## Limitações conhecidas

- A consulta ao vivo na Sepolia percorre os últimos `10.000` blocos recentes (em janelas de `2.000` blocos) para manter resposta rápida em RPCs públicos gratuitos; transações mais antigas aparecem no aviso de janela consultada e no link direto do Etherscan.
- Todos os parâmetros econômicos da Jornada da Marina (`IOF 0,38%`, `spread 1,00%`, tarifa `R$ 15,00`, câmbio `R$ 5,00/US$ 1,00` e preços do Oráculo `US$ 9,20 / 10,00 / 10,80`) são fictícios e educacionais.

---

## Aviso obrigatório de cenário fictício

> **Cenário fictício, apenas demonstração. Não é recomendação de investimento.** Código próprio licenciado sob **MIT** ([LICENSE](LICENSE)). Mascote Lina utilizada conforme regras oficiais do Hacklab Glina 2026.
