# Auditoria de Licenças — Cota Viva

> **Regra do Edital (Itens 9.5 e 13.5):** É permitido o uso de bibliotecas e componentes de código aberto sob **licença permissiva** (MIT, Apache-2.0, BSD, ISC, 0BSD), sendo **vedado** o emprego de componentes sob licença de reciprocidade obrigatória (*copyleft*: GPL, LGPL, AGPL).

## 1. Código Próprio
- **Licença:** MIT (`LICENSE` na raiz do repositório), respeitando a cessão/licença prevista no Item 13 do Edital.

---

## 2. Dependências de Produção (`license-checker --production`)

Executado em 04/12/2026 sobre o pacote do aplicativo web (`package.json`):

| Pacote | Licença | Status |
| :--- | :--- | :---: |
| `react@18.3.1` / `react-dom@18.3.1` | MIT | Conforme |
| `framer-motion@11.18.2` (`motion-dom`, `motion-utils`) | MIT | Conforme |
| `lucide-react@0.468.0` | ISC | Conforme |
| `viem@2.58.8` (`abitype`, `ox`, `isows`, `ws`, `@noble/*`, `@scure/*`, `@adraffy/ens-normalize`) | MIT | Conforme |
| `tslib@2.9.1` | 0BSD | Conforme |
| `typescript@5.6.3` (transitivo de `abitype`) | Apache-2.0 | Conforme |
| `eventemitter3`, `js-tokens`, `loose-envify`, `scheduler` | MIT | Conforme |

- **Total de dependências copyleft (GPL / LGPL / AGPL):** **0**.
- **Dependências totais (`node_modules` após `npm audit fix`):** `194` MIT, `19` Apache-2.0, `13` ISC, `6` BSD-2-Clause, `2` BSD-3-Clause, `2` BlueOak-1.0.0, `2` MPL-2.0 (permissiva por arquivo, pacote de build `lightningcss`/`@tailwindcss`), `1` Python-2.0, `1` CC-BY-4.0, `1` 0BSD — **0 pacotes copyleft** (`COPYLEFT: []`).

---

## 3. Ativos Gráficos, Fontes e Contratos

| Ativo | Fonte / Autor | Licença |
| :--- | :--- | :--- |
| **Fontes (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)** | Google Fonts | SIL Open Font License 1.1 (OFL-1.1) |
| **Ícones de UI (`lucide-react`)** | Lucide Contributors | ISC |
| **Favicon (`public/favicon.svg`)** | Autoria própria da equipe | MIT |
| **Mascote Lina (`public/lina/*.png` e `video/public/lina/*.png` — 10 poses oficiais)** | Kit oficial do Hacklab Glina (`hacklabglina.com`: `ola`, `avatar`, `cofrinho`, `pensando`, `alerta`, `comemorando`, `apontando`, `checklist`, `confiante`, `explicando`) | Uso autorizado pela Organizadora dentro do Hacklab Glina 2026 (mantendo proporções transparentes, cores originais — azul-petróleo, laranja queimado, marrom, bege — e as 2 regras de conduta) |
| **Capa do time 16:9 (`docs/capa-time.png` e `public/capa-time.png`)** | Autoria própria da equipe com as poses oficiais da Lina | MIT + kit oficial Lina |
| **Paleta de cores do app e vídeo** | Inspirada na identidade visual oficial do Hacklab Glina (`identity.css`: marfim `#F4F2ED`, areia `#EAE6DC`, carvão `#2C2924`, bronze `#8A6943`) | Adaptada com contraste WCAG AA+ |
| **Contrato (`contracts/CotaVivaToken.sol`)** | Autoria própria + `@openzeppelin/contracts` | MIT |
| **Áudio e SFX do vídeo (`video/public/audio/`)** | Síntese local com `msedge-tts` (MIT, fora do app) + efeitos sonoros matemáticos autorais (`sfx-click.wav`, `sfx-stamp.wav`) | MIT (geração local) |

---

## 4. Análise da Licença do Remotion (Portão de Conformidade — Item 8.2)

- **Fonte verificada:** `https://raw.githubusercontent.com/remotion-dev/remotion/main/LICENSE.md`
- **Resumo dos termos:** O Remotion **não** usa licença MIT. Ele adota uma **licença proprietária dual** (*Remotion License*):
  - **Free License:** gratuita apenas para pessoas físicas, organizações sem fins lucrativos ou empresas com até 3 funcionários.
  - **Company License:** exige licença paga para empresas com 4 ou mais funcionários.
- **Impacto frente ao Edital (Itens 9.5, 13.1 e 13.5):**
  1. Caso uma equipe premiada ceda os direitos da solução à **Glina Brasil Ltda.** (Item 13.1), código-fonte sob licença proprietária do Remotion **não pode ser sublicenciado/transferido livremente** sem avaliação da elegibilidade da empresa à *Company License*.
  2. Por segurança jurídica e conformidade estrita, o Remotion **não foi instalado** no aplicativo web nem incluído no repositório neste momento.
  3. **Opções para a equipe:**
     - **Opção A (Remotion isolado localmente):** gerar o arquivo `.mp4` localmente em pasta fora do repositório cedido e enviar apenas o `.mp4` final para o YouTube.
     - **Opção B (Plano B recomendado pela simplicidade):** gravar a tela da demo publicada com OBS Studio (1080p) seguindo `docs/roteiro-video.md` e `docs/narracao-video.txt` e finalizar em editor comum (Clipchamp / DaVinci / CapCut).
