# Conceito do Produto — **Cota Viva** (Desafio 05 · Hacklab Glina 2026)

> **Definição canônica:**  
> **Cota** é a sua fatia de um investimento dividido entre várias pessoas — como um pedaço igual de um imóvel comprado em grupo. **Cota tokenizada** é essa mesma fatia registrada como um **recibo digital numerado** em um cartório público na internet, onde você mesmo confere o que é seu sem depender de ninguém.

---

## 1. Metáfora Visual Única: O Recibo Vivo no Livro Público

- **Recibo Vivo:** cada cota tokenizada aparece como um recibo tátil e numerado emitido para um titular. Cada evento real ou simulado (`EMITIDA`, `TRANSFERIDA`, `BARRADA` ou `RESGATADA`) aplica um **carimbo datado** no recibo e grava uma **nova linha permanente** no **Livro Público** (linha do tempo verificável).
- **Arquitetura de 3 abas sem sobrecarga cognitiva:**
  1. **Entenda em 1 min:** explica *o que é → o que você ganha → 3 passos → exemplo concreto da Marina*, com glossário clicável (`TermTooltip`) para todo termo técnico no primeiro uso e fronteira da blockchain em accordion fechado.
  2. **Simular na prática:** fluxo guiado de 4 etapas (`1. Nasce`, `2. Muda de mão`, `3. Regra que barra`, `4. É resgatada`), exibindo apenas 1 mensagem e 1 CTA principal por etapa, com cálculos detalhados em accordions opcionais.
  3. **Verifique sua cota:** leitura real de saldo e eventos ERC-20 na **Ethereum Sepolia** via 4 botões de 1 clique, sem login e sem MetaMask, mantendo apenas Saldo + Linha do tempo em destaque e movendo reconciliação, Oráculo e fronteira para accordions fechados.
- **Toggle opcional `"Ver por dentro"`:** disponível nas abas interativas e **desligado por padrão**, revelando `decimals = 6`, unidades mínimas, bloco, hash e resumo em 1 frase para quem quiser investigar os bastidores técnicos.

---

## 2. Personagens Fictícios

- **Marina:** investidora iniciante conduzindo a simulação (`R$ 5.000,00` → `98,320000 cotas`).
- **Lucas:** destinatário com cadastro aprovado (`30,000000 cotas` transferidas).
- **Carlos:** perfil com verificação pendente usado para demonstrar o bloqueio preventivo (`BARRADA`).
- **Lina (mascote oficial do Hacklab Glina — kit completo de 10 poses):** apresentada na tela inicial (*"Oi! Eu sou a Lina — com a Glina na minha caixinha de massinha..."*), no glossário inline (`avatar`), nos 4 passos da Marina (`cofrinho`, `apontando`, `alerta`, `pensando`/`comemorando`) e nos estados da aba Sepolia (`checklist`, `alerta`, `confiante`), preservando proporções/cores originais e as 2 regras oficiais (explica com leveza; nunca recomenda investimentos e nunca inventa regras).

---

## 3. Valores Fictícios Consistentes (`Fundo Global Fictício · GDF-DEMO`, `decimals = 6`)

| Etapa / Cenário | Valores padrão verificados no código (`src/domain/quotaMath.ts`) |
| :--- | :--- |
| **Aporte inicial (Marina)** | **R$ 5.000,00** (intervalo aceito: R$ 100 a R$ 50.000) |
| **Custos fictícios transparentes** | IOF 0,38% (`-R$ 19,00`) + Spread 1,00% (`-R$ 50,00`) + Tarifa fixa (`-R$ 15,00`) = **`-R$ 84,00`** → **R$ 4.916,00 líquidos** |
| **Câmbio e Emissão** | **R$ 5,00 / US$ 1,00** → **US$ 983,20** → a **US$ 10,00/cota** = **`98,320000 cotas`** (`98.320.000` unidades mínimas) |
| **Transferência para Lucas** | **`30,000000 cotas`** → Marina fica com **`68,320000 cotas`**; Lucas com **`30,000000 cotas`** |
| **Regra que barra (Carlos)** | `0` cotas movidas; saldo de Marina permanece **`68,320000 cotas`** |
| **Resgate (Oráculo US$ 9,20)** | `68,320000 cotas × US$ 9,20 = US$ 628,54 = R$ 3.142,70 - R$ 15,00 tarifa de saída` = **`R$ 3.127,70` líquidos** |

---

## 4. Identidade Visual e Acessibilidade

- **Paleta oficial Hacklab Glina:** fundo marfim (`#F4F2ED`), areia (`#EAE6DC`), superfícies papel (`#FAF8F3`), carvão editorial (`#2C2924`), tinta (`#241F1B`), bronze (`#8A6943` / `#6E5232` com contraste AA ≥ 4,5:1), verde esmeralda (`#355E47`) e alerta terracota/vermelho (`#9E3A32`).
- **Acessibilidade e Movimento:** `MotionConfig reducedMotion="user"`, contraste WCAG AA verificado via Lighthouse, foco visível em todos os controles e zero overflow horizontal no mobile (`375×812`) e desktop (`1440×900`).
