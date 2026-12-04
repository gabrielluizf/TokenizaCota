# Conceito do Produto — **Cota Viva** (Desafio 05 · Hacklab Glina 2026)

> *"Sua cota não é um código misterioso: é um **Recibo Vivo** numerado, registrado em um **Livro Público** que qualquer pessoa pode conferir."*

---

## 1. Metáfora Visual Única: O Recibo Vivo no Livro Público

- **Recibo Vivo:** cada cota tokenizada aparece como um documento/cartão tátil e numerado emitido para um dono. Ele nunca "some no ar": cada evento real ou simulado (emissão, transferência, bloqueio ou resgate) aplica um **carimbo datado** no recibo e adiciona uma **nova linha permanente** no **Livro Público** (a linha do tempo verificável).
- **Conexão direta com o Edital (D-5):** a mesma metáfora do Recibo Vivo guia tanto a **Jornada da Marina** (simulação interativa passo a passo do ciclo de vida) quanto a área **"Verifique sua cota"** (leitura real de saldo e eventos de um contrato ERC-20 em rede de teste Ethereum Sepolia).
- **Separação transparente:** um quadro fixo e simples explica o que o registro público **comprova** (quem tem quantas cotas e quando mudou de mão) e o que **fica fora da blockchain** (regras jurídicas do fundo, custódia dos ativos e confirmação bancária de pagamento).

---

## 2. Personagens e Papéis

- **Marina (protagonista):** investidora iniciante fazendo sua primeira aplicação internacional fictícia.
- **Lucas (destinatário aprovado):** amigo com cadastro validado, apto a receber cotas.
- **Carlos (destinatário barrado):** perfil com verificação pendente / regra restritiva, usado para demonstrar segurança na prática.
- **Lina (OPCIONAL — mascote oficial do Hacklab Glina):** podemos incluir os PNGs oficiais da Lina em pequenos balões explicativos ao lado da Marina (ex.: *"Você recebeu 98,32 cotas em 04/12"*), seguindo estritamente as duas regras do edital (nunca recomenda investimento e nunca inventa regras). **Ponto para sua decisão abaixo.**

---

## 3. Roteiro das Cenas (< 3 minutos do início ao fim)

1. **Abertura (< 10 segundos):** Título direto (*"Veja como uma cota nasce, muda de mão e volta em reais"*), o **Recibo Vivo** já visível na tela, aviso discreto (*"Cenário fictício, apenas demonstração. Não é recomendação de investimento."*) e dois atalhos imediatos: **Começar com a Marina** ou **Ir para "Verifique sua cota" (Sepolia)**.
2. **Cena 1 — Nasce (Emissão):** Marina digita um valor em reais (padrão **R$ 5.000,00**). A tela mostra cada etapa sem mistério: desconto de custos fictícios → conversão em dólar → divisão pelo preço do dia no Oráculo → quantidade de cotas. Ao clicar **"Emitir cota"**, o Recibo Vivo ganha o carimbo `EMITIDA` e grava o 1º registro no Livro Público.
3. **Cena 2 — Muda de mão (Transferência aprovada):** Marina escolhe transferir parte das cotas (padrão **30,000000 cotas**) para **Lucas (Cadastro verificado)**. O Recibo se divide visualmente, os saldos de Marina e Lucas recalculam ao vivo e o Livro Público ganha o carimbo `TRANSFERIDA`.
4. **Cena 3 — Regra que barra (Segurança / Compliance):** Marina tenta transferir cotas para **Carlos (Cadastro pendente)**. A operação é barrada antes de acontecer; o Recibo recua intacto e exibe em português simples: *"Esta transferência não passou porque o destinatário ainda não concluiu a verificação de cadastro."*
5. **Cena 4 — É resgatada (Resgate + Oráculo):** Marina decide resgatar suas cotas restantes e pode testar 3 preços do dia no Oráculo fictício (**Subiu US$ 10,80**, **Estável US$ 10,00**, **Caiu US$ 9,20**) — deixando claro que cota oscila e não tem retorno garantido. Ao clicar **"Resgatar"**, o Recibo recebe o carimbo `RESGATADA (ENCERRADA)` (devolvido ao endereço zero) e o valor líquido volta em reais.
6. **Cena 5 — "Verifique sua cota" (Rede de Teste Sepolia — requisito do Edital):** Sem precisar baixar nada nem conectar carteira, o usuário clica em **carteiras de teste prontas** (ex.: *Carteira Ativa*, *Carteira Zerada*, *Carteira com Divergência / Oráculo desatualizado*, *Simular erro de rede*) ou cola qualquer endereço `0x...`. A página consulta via JSON-RPC público um contrato ERC-20 na Sepolia, traduz os eventos `Transfer` em frases humanas, reconcilia *saldo do contrato × soma dos eventos* e oferece link direto para o Etherscan Sepolia.
7. **Toggle global "Ver por dentro" (desligado por padrão):** Um interruptor no topo revela nos recibos e na linha do tempo os bastidores técnicos (`Transfer`, `decimals = 6`, `98320000` unidades mínimas, bloco, hash e link do explorador), sempre com **1 frase de tradução** para cada termo.

---

## 4. Valores Fictícios Consistentes (`Fundo Global Fictício · GDF-DEMO`, `decimals = 6`)

| Etapa / Cenário | Valores padrão (editáveis ao vivo) |
| :--- | :--- |
| **Aporte inicial (Marina)** | **R$ 5.000,00** (intervalo interativo: R$ 100 a R$ 50.000) |
| **Custos fictícios transparentes** | IOF 0,38% (`-R$ 19,00`) + Spread cambial 1,00% (`-R$ 50,00`) + Tarifa operacional (`-R$ 15,00`) = **R$ 4.916,00 líquidos** |
| **Câmbio fictício** | **R$ 5,00 / US$ 1,00** → **US$ 983,20** |
| **Oráculo fictício (emissão)** | **US$ 10,00 por cota** → **98,320000 cotas** (`98.320.000` unidades mínimas com `decimals = 6`) |
| **Transferência para Lucas** | **30,000000 cotas** → Marina fica com **68,320000 cotas**; Lucas com **30,000000 cotas** |
| **Resgate (Marina)** | 68,32 cotas × preço escolhido (`US$ 10,80` / `US$ 10,00` / `US$ 9,20`) × câmbio `R$ 5,00` menos taxa fictícia de saída `R$ 15,00` |

---

## 5. Decisões de Design, Acessibilidade e Stack

- **Identidade visual (fintech editorial confiável):** Fundo papel quente (`#FAF8F5`), cartões branco puro (`#FFFFFF`) com borda sutil e detalhe serrilhado/carimbado de recibo, texto tinta (`#0F172A`), primária **azul-petróleo** (`#0D5C63`), acento **terracota** (`#C85A17`), estados semânticos com contraste AA+ (`#15803D` aprovado, `#B91C1C` barrado, `#B45309` alerta).
- **Tipografia:** **Plus Jakarta Sans** (títulos), **Inter** (texto simples nível ensino fundamental) e **JetBrains Mono** (`tabular-nums` para valores e camada "Ver por dentro").
- **Acessibilidade e Movimento:** `prefers-reduced-motion` respeitado, navegação por teclado com foco visível, `aria-live` nos recálculos e erros, sem depender apenas de cor.
- **Stack enxuta (100% licenças permissivas, zero copyleft):** Vite + React + TypeScript + Tailwind CSS + Framer Motion + Lucide React + Vitest (deploy estático na Vercel, sem backend).
