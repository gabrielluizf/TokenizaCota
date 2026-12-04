# Roteiro do Vídeo Pitch — **Cota Viva** (2m40s · Máximo 3 minutos)

> **Especificação recomendada:** MP4 1920×1080, 30 fps, legendas em português legíveis (contraste AA), duração alvo **2m40s (160s)** para ter folga de 20s abaixo do limite de 3 minutos do Edital.
> **Regra do Edital (Item 9.2-A b/c):** publicar como **Público** ou **Não listado** (nunca Privado) no YouTube/Vimeo e testar em aba anônima.

---

## 1. Roteiro Cena a Cena (2m40s)

| Tempo | Duração | Cena / O que aparece na tela | Narração / Texto falado |
| :--- | :---: | :--- | :--- |
| **0:00 – 0:15** | 15s | **Gancho:** Tela inicial do **Cota Viva** aberta na demo publicada, com destaque no **Recibo Vivo #0001-MARINA** e na pergunta *"O que é a minha cota, afinal?"*. | *"Quando alguém ouve 'cota tokenizada', costuma pensar em código complicado ou até em golpe. O Cota Viva mostra, em menos de três minutos, que uma cota é só um Recibo Vivo registrado em um Livro Público que você mesmo confere."* |
| **0:15 – 0:30** | 15s | **Problema:** Mostrar rapidamente um explorador tradicional cheio de hashes hexadecimais vs. a tela limpa do Cota Viva em português simples. | *"Exploradores de blockchain foram feitos para programadores. Quem está começando não sabe como a cota nasce, muda de mão ou volta em reais. Nossa solução traduz tudo isso sem jargão."* |
| **0:30 – 1:00** | 30s | **Etapa 1 — Nasce:** Na aba *Jornada da Marina*, digitar `R$ 5.000`, mostrar IOF, spread, taxa, câmbio `R$ 5,00` e clicar **Emitir Recibo Vivo para Marina** (`98,320000 cotas`). Carimbo `EMITIDA` aparece e o Livro Público ganha a 1ª linha. | *"Conheça a Marina, investidora iniciante. Ela simula cinco mil reais, vê exatamente quanto custa cada etapa até virar dólar, e emite seu recibo de noventa e oito vírgula trinta e duas cotas. O Livro Público carimba e registra a criação na hora."* |
| **1:00 – 1:25** | 25s | **Etapa 2 — Muda de mão:** Passo 2, transferir `30` cotas para **Lucas (verificado)**. Mostrar saldos da Marina (`68,320000`) e do Lucas (`30,000000`) recalculando ao vivo e novo carimbo `TRANSFERIDA`. | *"Quando Marina envia trinta cotas para Lucas, que já tem cadastro aprovado, ninguém rasga o recibo anterior: o Livro Público adiciona uma nova linha e atualiza os dois saldos automaticamente."* |
| **1:25 – 1:50** | 25s | **Etapa 3 — Regra que barra + Ver por dentro:** Passo 3, escolher **Carlos (Cadastro pendente)** e clicar **Testar regra que barra**. Recibo treme e exibe `BARRADA`. Ligar o toggle **Ver por dentro** no topo para mostrar `TransferBlocked` e o glossário de 1 frase. | *"E se tentarem enviar para quem ainda não concluiu o cadastro? O próprio contrato barra a operação antes de mover um centavo e explica o motivo em português simples. E quem quiser ver os bastidores liga o modo 'Ver por dentro'."* |
| **1:50 – 2:10** | 20s | **Etapa 4 — É resgatada:** Passo 4, alternar o Oráculo fictício entre *Subiu US$ 10,80* e *Caiu US$ 9,20* e clicar **Resgatar cotas da Marina**. Carimbo `RESGATADA` e valor de volta em reais. | *"Na hora de resgatar, Marina testa o preço do dia no Oráculo — mostrando com transparência que o valor pode subir ou cair — devolve as cotas e recebe o valor líquido em reais."* |
| **2:10 – 2:30** | 20s | **Página "Verifique sua cota" (Sepolia ao vivo):** Trocar para a aba **Verifique sua cota**, clicar em **Carteira ativa (Sepolia)**, mostrar o saldo + linha do tempo lidos ao vivo, clicar em **Ver transação original** (Etherscan) e mostrar **Carteira zerada** vs **Simular falha de rede** + quadro *"O que a blockchain prova vs. o que fica fora"*. | *"Na aba 'Verifique sua cota', qualquer pessoa testa carteiras reais na rede Sepolia com um clique, confere a transação no Etherscan e vê o que a blockchain realmente comprova — separando saldo zero de erro de rede."* |
| **2:30 – 2:40** | 10s | **Fechamento:** Card final com nome **Cota Viva**, aviso de cenário fictício, link da demo na Vercel e link do repositório público no GitHub (MIT). | *"Esse é o Cota Viva: finanças internacionais mais claras, acessíveis e seguras para quem nunca investiu. Obrigado!"* |

---

## 2. Lista de Tomadas OBS para Gravação (1920×1080, 30 fps)

> Grave na URL pública da Vercel em **janela anônima limpa** (sem barra de favoritos), zoom em 100% ou 110%.

| Arquivo | O que fazer na tela | Duração alvo |
| :--- | :--- | :---: |
| `01-abertura.mp4` | Mostrar o topo e Hero da demo publicada na Vercel + passar o mouse nos 2 botões principais. | 15s |
| `02-marina-nasce.mp4` | Na *Jornada da Marina*, digitar `5000`, esperar o cálculo aparecer, clicar em **Emitir Recibo Vivo para Marina** e mostrar o carimbo `EMITIDA`. | 30s |
| `03-marina-transfere.mp4` | No Passo 2, manter `30`, clicar **Transferir para Lucas**, mostrar saldos atualizados e nova linha no Livro Público. | 25s |
| `04-regra-barra-por-dentro.mp4` | No Passo 3, clicar **Testar regra que barra**, esperar o card vermelho, ligar o toggle **Ver por dentro** no cabeçalho e rolar brevemente pelo glossário/código. | 25s |
| `05-resgate-oraculo.mp4` | Desligar **Ver por dentro**, ir ao Passo 4, alternar *Subiu* e *Caiu*, clicar **Resgatar cotas da Marina** e mostrar `RESGATADA`. | 20s |
| `06-verifique-sepolia.mp4` | Clicar na aba **Verifique sua cota**, clicar em **Carteira ativa (Sepolia)**, clicar em **Carteira zerada**, clicar em **Simular falha de rede** e rolar até o quadro *"O que o registro na blockchain prova"*. | 25s |
