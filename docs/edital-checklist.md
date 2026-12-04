# Checklist do Edital — Hacklab Glina 2026 (Desafio 05)

> **Fontes oficiais consultadas:**
> - [Edital nº 01/2026 — Hacklab Glina (Versão 2, revisada em 30/11/2026)](https://hacklabglina.com/assets/docs/Edital_Hacklab_Glina_2026.pdf?v=4)
> - Portal oficial: [hacklabglina.com](https://hacklabglina.com) e [hacklabglina.com/inscricao](https://hacklabglina.com/inscricao)
> - Enunciados e materiais do Desafio 05: `assets/js/desafios.js`, `assets/js/recursos-dados.js` e `assets/recursos/05-guia.md`

---

## 1. Metadados do Evento

| Item | Regra oficial do Edital |
| :--- | :--- |
| **Organizadora** | Glina Brasil Ltda. (CNPJ/MF nº 58.113.118/0001-06) |
| **Tema e eixos** | *"Finanças internacionais mais claras, acessíveis e seguras"* — educação financeira, UX, blockchain e segurança |
| **Formato e equipes** | 100% online no desenvolvimento; equipes de **1 a 4 participantes** (individual permitido), com 1 Líder ("Dono") |
| **Elegibilidade** | Pessoas físicas residentes no Brasil, 18+ anos na inscrição (menores de 18: emancipados ou autorização do Anexo V enviada para `hackathonhacklabglina@gmail.com` até 04/12/2026 às 23h59). Vedada participação de sócios/empregados/prestadores da Glina ou do operador do evento |
| **Prazo final (inscrição, equipe e submissão)** | **Sexta-feira, 04/12/2026, às 23h59 (horário de Brasília)**, exclusivamente na aba *"Meu projeto"* em `hacklabglina.com/times` |
| **Avaliação e premiação** | Avaliação online de **05 a 07/12/2026**; resultado e cerimônia presencial em **07/12/2026, às 17h**, no IME-USP, Bloco B (presença facultativa) |
| **Prêmios** | **1º lugar:** R$ 15.000,00 (divididos igualmente entre integrantes) · **2º e 3º lugares:** visitas institucionais + certificados · Melhores soluções ganham vitrine no site |
| **Canal formal** | `hackathonhacklabglina@gmail.com` (dúvidas no grupo oficial do WhatsApp e mentorias coletivas) |

---

## 2. Critérios de Avaliação (Anexo III)

Cada critério vale de **0 a 20 pontos** (máximo **100 pontos** pela média dos avaliadores + **10 pontos extras** opcionais):

| Critério | O que a Banca avalia | Pontos | Regra eliminatória / desempate |
| :--- | :--- | :---: | :--- |
| **Impacto (IM)** | Alcance em qualidade e quantidade; se resolve problema relevante e ajuda muitas pessoas | 0 a 20 | 1º critério de desempate |
| **Criatividade (CR)** | Novidade da abordagem vs. melhoria incremental | 0 a 20 | 2º critério de desempate |
| **Validação (VA)** | Viabilidade científica/técnica, entrega o que promete e funciona no mundo real | 0 a 20 | **Média < 12 desclassifica** · 3º desempate |
| **Relevância (RE)** | Responde ao desafio escolhido, completude, viabilidade técnica e usabilidade | 0 a 20 | **Média < 12 desclassifica** · 4º desempate |
| **Apresentação (AP)** | Eficácia da história (desafio, solução, importância) na página do projeto e no vídeo pitch de até 3 min | 0 a 20 | 5º critério de desempate |
| **Pontuação extra (PE)** | Check-in de ao menos 1 integrante durante a live de abertura (27/11/2026, 19h) | 0 ou +10 | Não conta para a pontuação mínima |

- **Fórmula:** `Nota final = IM + CR + VA + RE + AP + PE`.
- **Desempate final:** após a ordem dos 5 critérios, vence quem obteve primeiro o selo *"Projeto enviado"*.

---

## 3. Checklist Obrigatório de Submissão (Itens 9.2 e 9.2-A)

> **Atenção:** O descumprimento de qualquer item do **9.2-A** importa **desclassificação automática** antes da pontuação.

- **7 campos obrigatórios na Plataforma (`hacklabglina.com/times` > "Meu projeto"):**
  1. Nome do projeto;
  2. Resumo do projeto;
  3. Link público para o vídeo pitch de até 3 minutos (ou slides);
  4. Link para o código-fonte em repositório público (ex.: GitHub);
  5. Link da demo em funcionamento no navegador;
  6. Detalhes do projeto (documentação técnica: o que faz, como testar, tecnologias, testes realizados, limitações, declaração de dados fictícios e componentes de terceiros com licenças);
  7. Declaração de uso de inteligência artificial (ferramentas usadas e finalidade, ou declaração de não uso).

---

## 4. Restrições Legais, Técnicas e de Conteúdo

1. **Licenças open-source (Itens 9.5 e 13.5):** permitido apenas código de terceiros sob **licenças permissivas** (MIT, Apache-2.0, BSD, ISC). **É vedado o uso de componentes sob licença copyleft** (GPL, LGPL, AGPL). Todas as dependências devem ser declaradas.
2. **Propriedade intelectual (Item 13):**
   - Equipes em **1º, 2º e 3º lugares** cedem à Glina todos os direitos patrimoniais de autor sobre a solução (e devem tornar o repositório privado ou transferi-lo à Glina se solicitado após o resultado — Item 13.8).
   - Equipes não premiadas mantêm titularidade, outorgando à Glina licença não exclusiva, gratuita e irrevogável.
3. **Declaração e termos de IA (Itens 9.2 vii e 9.4):** ferramentas de IA generativa devem ter termos compatíveis com cessão/licenciamento e ser declaradas explicitamente.
4. **Acesso zero-fricção na demo (Item 9.2-A d):** proibida exigência de download, extensão (ex.: obrigar MetaMask), cadastro ou criação de conta. Para D-5, é **obrigatório oferecer acesso de teste pronto** (botão de demonstração / carteiras de teste embutidas).
5. **Dados fictícios e escopo Glina (Itens 4.3, 4.4 e FAQ):** usar 100% dados fictícios e declarar isso na tela e na documentação; nunca expor dados pessoais, credenciais ou chaves privadas; não inventar produtos reais nem arquitetura proprietária da Glina; **nunca prometer rentabilidade ou fazer recomendação de investimento**.
6. **Mascote Lina (opcional para D-5 — Aba Lina e FAQ):** caso utilizada, manter proporções/cores originais do kit oficial e cumprir 2 regras: **(i) explica e ensina, nunca recomenda onde investir**; **(ii) nunca inventa regras** (quando não sabe, admite e orienta buscar o canal oficial).
7. **Conduta (Item 9.2-A e):** nenhum conteúdo ofensivo, discriminatório ou impróprio em textos, código, demo ou vídeo.

---

## 5. Requisitos Oficiais do Desafio 05 — *"O que é a minha cota, afinal?"*

- **Missão oficial (site e `desafios.js`):** Explicar e demonstrar, de forma visual e interativa, o ciclo de vida da cota (como nasce, muda de mão e é resgatada) e construir a página **"Verifique sua cota"** para o investidor conferir sozinho o que tem.
- **Entregável oficial (Anexo I do Edital):** *"Página 'verifique sua cota' que lê saldo e eventos de um contrato em rede de teste a partir de uma carteira fictícia e monta uma linha do tempo em português simples, com link para a transação original e tratamento de dados ausentes ou inconsistentes."*
- **Critérios específicos esperados (`desafios.js` e `05-guia.md`):**
  - Separação clara entre cota, token, carteira e documento jurídico (o que a blockchain comprova vs. o que fica fora dela);
  - Leitura de saldo e eventos (`Transfer`, etc.) de um contrato em rede de teste a partir do endereço da carteira;
  - Linha do tempo cronológica em português simples (emissão, transferência, bloqueio, resgate) com data, quantidade e contraparte;
  - Link direto (1 clique) para a evidência técnica original no explorador de blocos;
  - Tratamento explícito de dados ausentes, endereço inválido, carteira zerada, erro de RPC (zero ≠ erro) e inconsistência entre saldo do contrato e histórico de eventos;
  - Documentação de `decimals` (ex.: `1.000.000` unidades mínimas = `1,000000` cota se `decimals = 6`) e oráculo fictício de valor da cota com aviso de dado desatualizado;
  - Testes automatizados da tradução/reconciliação de eventos.

---

## 6. Divergências Encontradas entre o Prompt Inicial e o Edital

> Regra do projeto: **se algo divergir do prompt inicial, o Edital manda.**

| Ponto | Prompt inicial | O que o Edital / Guia 05 exige | Decisão adotada (Edital prevalece) |
| :--- | :--- | :--- | :--- |
| **Rede de teste vs. dados apenas mockados** | "Sem backend. Toda a lógica roda no cliente (estado local + dados mockados)." | Anexo I exige página **"verifique sua cota"** lendo saldo e eventos de um contrato em rede de teste com link para a transação original e tratamento de erros/inconsistências. | Manter **100% front-end estático na Vercel (sem backend, sem MetaMask)**: além do simulador interativo local do ciclo de vida da cota, incluir a seção integrada **"Verifique sua cota"** lendo ao vivo um contrato ERC-20 real em **Ethereum Sepolia** via JSON-RPC público (com carteiras prontas de 1 clique e fallback gracioso). |
| **Declaração de uso de IA e licenças** | Pedia MIT e README completo. | Itens 9.2 (vii), 9.5 e 13.5 exigem declaração explícita de ferramentas de IA e auditoria de dependências (zero copyleft). | Incluir seção de declaração de IA e inventário de licenças permissivas no `README.md` e no material de submissão. |
| **Mascote Lina** | Citava personagem fictícia ("ex.: Marina"). | O Hacklab oferece a mascote oficial **Lina** como recurso opcional no D-5 com 2 regras de conduta. | Manter **Marina** como investidora protagonista e propor **Lina** como opção opcional de guia educativa em `docs/conceito.md` para aprovação. |

---

## 7. Tabela de Rastreabilidade (Exigências × Implementação)

| Exigência | Fonte no Edital | Status | Onde será / foi atendida |
| :--- | :--- | :---: | :--- |
| Tema, público leigo e linguagem em português simples | Site + Anexo I + `desafios.js` | [x] Atendida | Toda a interface em `src/components/` e textos sem jargão |
| Ciclo completo da cota (Nasce, Muda de mão, Regra que barra, Resgatada) | Desafio 05 (`desafios.js`) | [x] Atendida | `src/components/MarinaJourney.tsx` + `src/components/LiveReceiptCard.tsx` |
| Página "Verifique sua cota" lendo contrato em rede de teste (Sepolia) | Anexo I + `05-guia.md` | [x] Atendida | `src/components/VerifyQuotaSection.tsx` + `src/domain/sepoliaReader.ts` (4 RPCs públicos com fallback) |
| Linha do tempo cronológica traduzida + link 1-clique para explorador | Anexo I + `05-guia.md` | [x] Atendida | `src/components/PublicBookTimeline.tsx` + `src/domain/eventTranslator.ts` |
| Tratamento de erros, saldo zero vs. erro RPC, dados ausentes e reconciliação | Anexo I + `05-guia.md` | [x] Atendida | `reconcileBalance()` + cards explícitos de erro/snapshot em `VerifyQuotaSection.tsx` |
| Separação "o que a blockchain comprova vs. o que fica fora dela" + `decimals` + Oráculo | `05-guia.md` + `desafios.js` | [x] Atendida | `BlockchainBoundaryCard.tsx`, `quotaMath.ts` (`6` decimais `bigint`) e Oráculo em `MarinaJourney.tsx` / `VerifyQuotaSection.tsx` |
| Acesso pronto sem download, sem login e sem instalar carteira/extensão | Item 9.2-A (d) | [x] Atendida | 4 botões de 1 clique (`WALLET_PRESETS`) + acesso direto no navegador |
| Dados 100% fictícios, aviso visível e zero promessa de retorno | Item 4.4 + FAQ + `desafios.js` | [x] Atendida | Aviso no `Hero.tsx`, `Footer.tsx`, `BlockchainBoundaryCard.tsx` e `README.md` |
| Apenas licenças permissivas (zero copyleft) | Itens 9.5 e 13.5 | [x] Atendida | Auditado com `license-checker` em `docs/licencas.md` (0 pacotes copyleft) |
| Repositório público, licença MIT, README completo e declaração de IA | Itens 9.2 e 9.2-A (a, f) | [x] Atendida | `https://github.com/gabrielluizf/TokenizaCota` (`LICENSE`, `.gitignore`, `.env.example`, `README.md`, `docs/declaracao-ia.md`, `docs/seguranca.md`) |
| Demo pública publicada sem login, sem download e com rewrites SPA | Itens 9.2 (v) e 9.2-A (c, d) | [x] Atendida | `https://cota-viva.vercel.app` (Lighthouse: `98` / `100` / `100`; HTTP `200` em `/` e `/verifique`; CSP + HSTS ativos) |
| Roteiro de vídeo pitch até 3 min + testes automatizados + segurança | Itens 9.2 (iii), `05-guia.md` | [x] Renderizado com áudio (`2m19s`, falta upload público) | `video/out/hacklab-glina-cota-viva.mp4` (`140 ppm`, pausas de pontuação + tópico, legendas sincronizadas), `docs/roteiro-video.md`, `src/domain/__tests__/` (`13/13` testes) |
| **Mascote Lina e capa do time (`1920×1080`)** | Aba Mascote / Guia 05 | [x] Atendida | Todas as 10 poses oficiais integradas em `public/lina/` e `video/public/lina/` + capa 16:9 em `docs/capa-time.png` |
| Submissão na plataforma (`hacklabglina.com/times` > "Meu projeto") com os 7 campos | Itens 9.2 e 9.3 | [ ] Ação manual | Textos prontos em `docs/submissao-plataforma.md` + capa `docs/capa-time.png` (enviar até `04/12/2026 às 23h59`) |
