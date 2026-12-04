# Roteiro Final do Vídeo Pitch — **Cota Viva** (2m39s · H.264 1080p @ 30fps)

> **Especificação verificada:** `1920×1080` · `30 fps` · `H.264 (--crf=18)` · `4.780 frames` = **`2m39,3s`** (abaixo do teto de `2m45s` e do limite de `3 min` do Edital).
> **Fontes de verdade:** `docs/conceito.md`, `docs/edital-checklist.md`, `src/` (`src/domain/quotaMath.ts`) e a demo publicada em `https://cota-viva.vercel.app`.

---

## 1. Roteiro Sincronizado Cena a Cena (`video/STORYBOARD.md`)

| Tempo | Duração | Cena | O que aparece na tela (demo real + motion) | Narração / Legenda embutida |
| :---: | :---: | :--- | :--- | :--- |
| **0:00 – 0:10** | 10s | **1. Gancho** | Pergunta direta *"Você investe fora do país… mas sabe o que é a sua cota?"* + zoom suave no Recibo Vivo real e Lina. | *"Você já pensou em investir fora do país, mas travou quando ouviu 'cota tokenizada'?"* |
| **0:10 – 0:25** | 15s | **2. Problema + Desafio 05** | Contraste: explorador técnico (`0xddf252ad... · uint256`) vs. tradução humana no Desafio 05. | *"Exploradores tradicionais mostram códigos técnicos que assustam quem está começando. No Desafio 05, traduzimos em português simples como a cota nasce, muda de mão e é resgatada."* |
| **0:25 – 0:55** | 30s | **3. Demo · Nasce** | Tela real da Jornada da Marina: `R$ 5.000,00` descontando IOF `0,38%` (`-R$ 19`), spread `1,00%` (`-R$ 50`) e tarifa (`-R$ 15`) -> líquido `R$ 4.916,00` -> câmbio `R$ 5,00/USD` = `US$ 983,20` -> `98,320000 cotas` + carimbo `EMITIDA`. | *"Na Jornada da Marina, R$ 5.000 mostram IOF (0,38%), spread (1%) e tarifa (R$ 15) antes de confirmar. Ao câmbio de R$ 5,00, os R$ 4.916 líquidos viram US$ 983,20 — ou 98,320000 cotas a US$ 10. Ao clicar em Emitir, o Recibo Vivo recebe o carimbo EMITIDA e grava a 1ª linha no Livro Público."* |
| **0:55 – 1:17** | 22s | **4. Demo · Muda de mão** | Tela real de transferência de `30,000000 cotas` para Lucas (cadastro verificado) -> saldos `68,320000` e `30,000000` + carimbo `TRANSFERIDA`. | *"Marina transfere 30,000000 cotas para Lucas, que já tem cadastro verificado. Saldos recalculam na hora (68,320000 e 30,000000) e o Livro Público ganha o carimbo TRANSFERIDA."* |
| **1:17 – 1:37** | 20s | **5. Demo · Regra que barra** | Tela real da tentativa para Carlos (cadastro pendente): operação barrada com explicação em português simples e carimbo `BARRADA` (saldo intacto `68,320000`). | *"Se tentarem enviar para Carlos, com cadastro pendente, a regra do próprio contrato barra. O Recibo recua intacto e explica o motivo em português simples — sem mover saldo."* |
| **1:37 – 1:55** | 18s | **6. Demo · É resgatada** | Tela real do Passo 4 com Oráculo fictício (`Caiu para US$ 9,20`) -> `68,32 cotas` viram `R$ 3.127,70` líquidos + carimbo `RESGATADA`. | *"No resgate, o Oráculo fictício mostra que a cota pode subir ou cair — tokenizar não garante lucro. Com a cota a US$ 9,20, Marina devolve as cotas e recebe R$ 3.127,70 líquidos na simulação."* |
| **1:55 – 2:15** | 20s | **7. Verifique sua cota (Sepolia + Erro)** | Tela real da aba *Verifique sua cota* lendo `0x1c7D...7238` via 4 RPCs públicos na Sepolia + link Etherscan + estado real de erro RPC separado de saldo zero (`ERRO RPC ≠ 0,000000`). | *"Em 'Verifique sua cota', carteiras de 1 clique leem ao vivo a Ethereum Sepolia com link no Etherscan. E erro de consulta RPC aparece separado de saldo zero, com opção de tentar de novo ou ver snapshot."* |
| **2:15 – 2:30** | 15s | **8. Toggle "Ver por dentro"** | Capturas reais alternando o switch **Ver por dentro** (Ligado -> Desligado), revelando `decimals=6`, `TransferBlocked` e glossário de 1 frase. | *"Por padrão, zero jargão. Quem quiser ver os bastidores liga o botão 'Ver por dentro'. Cada termo técnico ganha 1 frase simples — e pode ser desligado a qualquer momento."* |
| **2:30 – 2:39** | 9,3s | **9. Fechamento + Fronteira + Aviso** | Tela real do quadro *O que a blockchain comprova vs. o que fica fora* + tela final legível (> 4s) com `cota-viva.vercel.app`, `github.com/gabrielluizf/TokenizaCota` e aviso completo. | *"Veja o que o registro comprova (saldo e histórico) e o que fica fora (lastro e pagamento). Cenário fictício, não é recomendação de investimento. Teste agora em cota-viva.vercel.app."* |

---

## 2. Mixagem e Prévia Local (`@remotion/player`)
- **Áudio opcional:** se desejar gravar voz humana, salve em `video/public/audio/narracao.mp3` (alvo de loudness `-16 LUFS` integrado, pico real `≤ -1 dBTP`; crossfade e fade-in/out de `1s` já implementados em `video/src/components/AudioTrack.tsx`) e passe `hasNarrationAudio: true` em `video/src/Root.tsx`.
- **Gravações OBS opcionais:** se preferir substituir telas estáticas por vídeo em movimento, salve clipes `1920×1080` em `video/public/clips/` (duração máxima por tomada igual à tabela acima).
- **Prévia no navegador antes de renderizar:**
  ```powershell
  cd video
  npm run preview:player
  ```
  Acesse `http://localhost:4175/preview.html` para assistir, pular para qualquer cena e conferir as guias de área segura (`5%` / `10%` inferior).
