# Storyboard — Vídeo Pitch **Cota Viva** (Hacklab Glina 2026 · Desafio 05)

- **Duração total:** controlada dinamicamente por `video/src/audioTimeline.ts` (`4.185 frames` / `2m19,5s`, abaixo de `2m45s` e do teto de `3m00s` do Edital).
- **Formato:** `1920×1080`, `30 fps`, `H.264 (--crf=18)` + áudio `AAC 192 kbps` (`pt-BR-FranciscaNeural`, ritmo calmo `~140 ppm`, pausas fiéis à pontuação portuguesa `520–750 ms` + `~1,12 s` nas mudanças de tópico, normalizado em `-16 LUFS`).
- **Paleta:** Oficial do Hacklab Glina (`#F4F2ED`, `#EAE6DC`, `#FAF8F3`, `#241F1B`, `#2C2924`, `#8A6943`, `#355E47`, `#836323`, `#9E3A32`).

| Cena | Quadro visual | Sincronia áudio × tela |
| :--- | :--- | :--- |
| **1. O que é** | Hero novo → analogia de 4 fatias iguais (25%) → Recibo Vivo #0001 em Cartório Público | Pergunta inicial → explicação da fatia → conversão em recibo digital |
| **2. O que você ganha** | 3 cartões limpos surgindo um a um conforme cada frase | 1. Confere sozinho · 2. Regras protegem antes · 3. Sem promessa mágica |
| **3. Nasce** | `03-step1-preview.png` → `04-step2-minted-transfer.png` (`SpotlightStage` nos campos ativos) | R$ 5.000 → taxas -R$ 84 → líquido US$ 983,20 → `98,320000 cotas` (`EMITIDA`) |
| **4. Muda de mão** | `04-step2-minted-transfer.png` → `05-step3-ready-block.png` | Envio de `30` cotas para Lucas aprovado → `TRANSFERIDA` e saldo `68,320000` |
| **5. Regra barra** | `05-step3-ready-block.png` → `06-step3-blocked.png` | Carlos pendente → bloqueio preventivo antes de mover saldo (`BARRADA`) |
| **6. É resgatada** | `07-step4-redeemed.png` | Oscilação para `US$ 9,20` → devolução e `R$ 3.127,70` líquidos (`RESGATADA`) |
| **7. Verifique sua cota** | `08-sepolia-live.png` → `09-rpc-error.png` | 1 clique sem login na Sepolia + linha do tempo Etherscan + erro RPC ≠ zero |
| **8. Fechamento** | `10-boundary-open.png` → card final com aviso e links | Fronteira *Comprova vs. Fica fora* → aviso de cenário fictício + URLs finais |
