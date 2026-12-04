# Auditoria Completa do Vídeo Atual (`video/`)

> **Objetivo:** Revisar o vídeo v1 (`video/src/scenes/CotaVivaPitch.tsx` + `timing.ts` + `subtitles.ts`) frente às fontes de verdade do projeto (`docs/conceito.md`, `docs/edital-checklist.md`, `src/` e a demo publicada em `https://cota-viva.vercel.app`) antes da refação completa.

---

## Tabela de Auditoria (Problemas, Gravidade e Correções)

| Eixo | Problema encontrado | Onde (arquivo / cena / frame) | Gravidade | Correção planejada |
| :--- | :--- | :--- | :---: | :--- |
| **Fidelidade** | Bug de carimbo invisível: `stampDelayFrames={425}` com `opacity: pop` deixa o selo `AGUARDANDO` invisível do frame `0` ao `424` de `Step1MintScene`. | `ReceiptMock.tsx:78` + `CotaVivaPitch.tsx:203` (frames 900–1324) | **Alta** | Separar selo estático inicial (`AGUARDANDO`) do carimbo animado (`Stamp.tsx` entra visível e carimba na troca de estado). |
| **Fidelidade** | Aviso da barra superior omitiu a segunda metade obrigatória: exibiu *"Cenário fictício · Apenas demonstração"* sem *"Não é recomendação de investimento"*. | `SceneShell.tsx:86` (todos os frames) | **Alta** | Incluir o texto completo *"Cenário fictício, apenas demonstração. Não é recomendação de investimento."* em local legível e no fechamento (≥ 4s). |
| **Fidelidade** | Cena de resgate mostra `R$ 3.127,70` sem explicitar a conta (`68,32 cotas × US$ 9,20 = US$ 628,54 -> R$ 3.142,70 - R$ 15,00`) e não mostra o cenário estável (`R$ 3.401,00`). | `CotaVivaPitch.tsx:373` (frames 3180–3780) | **Média** | Usar captura real da demo + callouts com números exatos conferidos em `src/domain/quotaMath.ts`. |
| **Fidelidade / Edital** | Cenas 2 a 7 usam apenas cards estáticos recriados em código em vez de telas reais da demo publicada (`https://cota-viva.vercel.app`). | `CotaVivaPitch.tsx:163–455` | **Alta** | Capturar telas reais 1920×1080 da demo publicada clicando em cada etapa + aplicar `ZoomPan` guiado e marcador de clique. |
| **Cobertura Edital** | Toggle **"Ver por dentro"** não aparece sendo ligado e desligado na interface real (apenas texto estático no recibo). | `CotaVivaPitch.tsx:277–333` | **Alta** | Incluir sequência dedicada mostrando o switch **"Ver por dentro"** desligado -> ligado -> desligado na UI real. |
| **Cobertura Edital** | Aba **"Verifique sua cota"** não mostra a tela real da Sepolia, a linha do tempo traduzida com link para o Etherscan nem o card real de erro RPC separado de saldo zero. | `CotaVivaPitch.tsx:391–455` (frames 3780–4380) | **Alta** | Exibir capturas reais da carteira ativa na Sepolia (`0x33fb...`), carteira zerada (`0x0505`), erro RPC simulado e quadro de fronteira da blockchain. |
| **Ritmo** | Gancho tem `15s` (450f) em vez de `0–10s` direto na pergunta do leigo; `Step1MintScene` fica `14s` sem mudança de foco ou corte visual. | `timing.ts:7,9` + `CotaVivaPitch.tsx:38–213` | **Média** | Encurtar Gancho para `10s` com pergunta direta; garantir troca de plano/zoom/callout a cada `3–6s` em todas as cenas. |
| **Ritmo / Transições** | Cortes secos entre todas as 8 cenas sem transição discreta. | `CotaVivaPitch.tsx:520–546` | **Baixa** | Usar `TransitionSeries` (`@remotion/transitions`) com transições curtas de `10 frames`. |
| **Legibilidade** | Fontes entre `14px` e `28px` em `1080p` (abaixo do mínimo `40px` para callouts e textos principais de tela); textos longos com 3+ linhas. | `SceneShell.tsx`, `ReceiptMock.tsx`, `CotaVivaPitch.tsx` | **Alta** | Padronizar títulos e callouts principais em `≥ 40px` (`theme.ts`), no máximo 2 linhas por bloco e hierarquia `título -> número-chave -> apoio`. |
| **Legibilidade** | Legenda posicionada em `bottom: 34px` (~3,1% da altura), invadindo a zona de risco inferior (player do YouTube/celular). | `SubtitleBar.tsx:17` | **Alta** | Posicionar legendas na zona segura inferior (`bottom: 108px`, 10% da altura de `1080px`) e margens laterais de `5%` (`96px`). |
| **Tipografia** | `SceneShell.tsx` usa `system-ui` em vez das fontes oficiais do app (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`). | `SceneShell.tsx:21` | **Média** | Carregar fontes via `@remotion/google-fonts` no `theme.ts`. |
| **Áudio** | Não há trilha/componente `<Audio>` preparado para receber narração gravada com volume por frame e crossfade de 6–10 frames. | `video/src/` (ausente) | **Média** | Criar `AudioTrack.tsx` pronto para receber `public/audio/narracao.mp3` com crossfade de 8 frames e especificação de mixagem (-16 LUFS / -1 dBTP) documentada. |
| **Técnica** | `package.json` usa `^4.0.242` em vez de versões exatas alinhadas (`4.0.548`); falta `@remotion/player` e `preview.html`. | `video/package.json` | **Alta** | Fixar `4.0.548` em todos os pacotes `remotion`/`@remotion/*`, adicionar `@remotion/player` e criar `video/preview.html`. |
| **Técnica** | `interpolate()` sem `extrapolateLeft: 'clamp'` e `useCurrentFrame()` acoplado dentro de cenas inteiras. | `CotaVivaPitch.tsx:92,393` | **Média** | Isolar `useCurrentFrame()` em componentes pequenos (`ZoomPan`, `Callout`, `Stamp`, `Caption`) e travar ambos os extremos com `clamp`. |

---

## Resumo da Auditoria

- **14 problemas mapeados:** `7` de gravidade **Alta**, `6` de gravidade **Média**, `1` de gravidade **Baixa**.
- **Prioridade imediata na refação:**
  1. Garantir **100% de fidelidade visual** mostrando telas reais da demo publicada (`https://cota-viva.vercel.app`) com zoom guiado no ponto de clique.
  2. Corrigir o bug de `opacity: 0` no carimbo inicial e tornar legíveis todos os textos em `1080p` (`≥ 40px`, máx. 2 linhas, legendas acima de `10%` inferior).
  3. Cobrir explicitamente cada item do Edital na UI real: ciclo completo, regra que barra, toggle **"Ver por dentro"** ligando/desligando, **"Verifique sua cota"** na Sepolia + erro RPC ≠ saldo zero, e fronteira da blockchain + aviso completo no fechamento (`≥ 4s`).
