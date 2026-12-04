# Matriz de Conformidade & Plano de Alinhamento — Cota Viva (Hacklab Glina 2026 · Desafio 05)

> **Fonte da verdade:** [Edital nº 01/2026 — Hacklab Glina (Versão 2, 30/11/2026)](https://hacklabglina.com/assets/docs/Edital_Hacklab_Glina_2026.pdf?v=4) + Guia oficial do Desafio 05 (`05-guia.md` e `desafios.js`).  
> **Prazo final oficial:** **04/12/2026 às 23h59 (horário de Brasília)**, via `hacklabglina.com/times` (aba *"Meu projeto"*).  
> **Público-alvo:** Pessoas leigas, sem conhecimento prévio de blockchain, tokenização ou termos financeiros.

---

## 1. Critérios, Pesos e Restrições Extraídos do Edital

- **Critérios de Avaliação (Anexo III):** 5 critérios de **0 a 20 pontos** cada (`Impacto`, `Criatividade`, `Validação`, `Relevância`, `Apresentação`) + até **+10 pontos extras** por check-in na live de abertura (`27/11/2026`).
  - **Regra eliminatória:** média **< 12** em **Validação** ou **Relevância** desclassifica automaticamente.
  - **Ordem de desempate:** Impacto → Criatividade → Validação → Relevância → Apresentação → quem obteve primeiro o selo *"Projeto enviado"*.
- **Checklist Obrigatório (Item 9.2-A — descumprimento desclassifica):**
  - `(a)` Repositório público (GitHub)
  - `(b)` Vídeo pitch de até 3 min (ou slides) por link público
  - `(c)` Todos os links públicos e abertos (sem login/privacidade) até o resultado
  - `(d)` Demo zero-fricção: roda no navegador sem download/extensão/login; D-5 exige carteiras/acesso de teste pronto
  - `(e)` Linguagem respeitosa, zero conteúdo ofensivo
  - `(f)` Todos os **7 campos do Item 9.2** preenchidos e selo *"Projeto enviado"*
- **Licenças e IA (Itens 9.2 vii, 9.4, 9.5, 13.5):**
  - Apenas licenças permissivas (`MIT`, `Apache-2.0`, `BSD`, `ISC`). **Zero copyleft (`GPL`, `LGPL`, `AGPL`)**.
  - Declaração explícita de ferramentas de IA e dados 100% fictícios (sem recomendação de investimento nem promessa de rentabilidade).

---

## 2. Definição Canônica Unificada (Site · Vídeo · Planos · README · Submissão)

> **O que é uma cota tokenizada?**  
> **Cota** é a sua fatia de um investimento dividido entre várias pessoas — como um pedaço igual de um imóvel comprado em grupo. **Cota tokenizada** é essa mesma fatia registrada como um **recibo digital numerado** em um cartório público na internet, onde você mesmo confere o que é seu sem depender de ninguém.

---

## 3. Inventário Inicial & Matriz de Conformidade

| Requisito / Critério do Edital ou Problema Reportado | Artefato Afetado | Estado Inicial (pré-alinhamento) | Lacuna Identificada | Ação Planejada | Prioridade | Status | Evidência |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **Problema 1 & Apresentação/Impacto:** Explicar o que é cota tokenizada em ≤ 5s acima da dobra sem jargão | Site (`Hero.tsx`, `App.tsx`), Vídeo, `conceito.md`, `README.md`, `submissao-plataforma.md` | Hero dizia *"Recibo Vivo no Livro Público"* sem definir o que é **cota** nem **cota tokenizada** com analogia cotidiana; faltava ordem *o que é → o que ganho → 3 passos → exemplo* | Leigos não entenderam o que é e o que faz uma cota tokenizada | Criar aba inicial **"Entenda em 1 min"** com definição em 2 frases (analogia do imóvel dividido), ordem explícita em 4 blocos e glossário inline (`TermTooltip`) | **P0** | `[x]` Atendida em todos os artefatos | `Hero.tsx`, `TermTooltip.tsx`, `README.md`, `docs/conceito.md`, Cena 1 do vídeo |
| **Problema 2 & Relevância (Usabilidade):** Reduzir carga cognitiva (1 ideia por tela, 1 CTA, divulgação progressiva) | Site (`App.tsx`, `MarinaJourney.tsx`, `VerifyQuotaSection.tsx`) | Hero sempre visível acima das ferramentas; breakdown técnico, rádios, tabela de oráculo e fronteira blockchain expostos tudo junto | Página com informação demais ao mesmo tempo causava confusão | Separar em 3 abas limpas (`Entenda em 1 min`, `Simular na prática`, `Verifique sua cota`); mover detalhes de taxas, opções extras de bloqueio, reconciliação, histórico do oráculo e fronteira para `Accordion` fechado; máx. 1 CTA principal por tela | **P0** | `[x]` Atendida e validada em produção | `Header.tsx`, `Accordion.tsx`, `MarinaJourney.tsx`, `VerifyQuotaSection.tsx`, Lighthouse A11y `100` |
| **Problema 4 & Validação (Segurança Web):** Vulnerabilidades npm (`npm audit`), CSP, sanitização, segredos, contrato | `package.json`, `vercel.json`, `.env.example`, `src/domain/`, `contracts/CotaVivaToken.sol` | `npm audit` apontava `8` vulnerabilidades (`2` críticas, `3` altas); `vercel.json` sem headers CSP/XSS; faltava sanitizador centralizado e `_update` no ERC-20 | Sem auditoria de segurança completa, headers de proteção e proteção em `transfer()` | Executar `npm audit fix`, criar `validators.ts` + testes, adicionar headers CSP/nosniff/XFO em `vercel.json`, criar `.env.example`, endurecer `_update` em `CotaVivaToken.sol`, validar XSS e rodar E2E/Lighthouse | **P0** | `[x]` Atendida e verificada em produção | `npm audit` (`0` vulns), `0` copyleft, `13/13` testes, headers HTTP ao vivo, E2E `0` erros, `docs/seguranca.md` |
| **Problema 3 & Apresentação (Vídeo ≤ 3 min):** Roteiro simples, 1 ideia/frase e narração neural com pausas naturais | `docs/roteiro-video.md`, `docs/narracao-video.txt`, `video/src/` | Narração antiga a `+10%` sem controle de pausas entre frases e pulando direto para código/fluxo técnico sem explicar a analogia | Pausas irregulares, ritmo rápido e pouca clareza para leigos | Reescrever roteiro com frases curtas na ordem canônica; sintetizar frase a frase (~140–150 ppm) com pausas de pontuação portuguesa e troca de tópicos + legendas exatas e capturas novas | **P1** | `[x]` Renderizado e verificado (`ffprobe`) | `video/out/hacklab-glina-cota-viva.mp4` (`139,52s` / `2m19,5s`, `140 ppm`, pausas `520–750 ms` + `~1,12 s` por tópico, `h264`+`aac`, `4185` frames), `video/preview.html` (`200`) |
| **Anexo I & Guia D-5:** Página *"Verifique sua cota"* na Sepolia com link transação, reconciliação e erro RPC ≠ saldo zero | `VerifyQuotaSection.tsx`, `sepoliaReader.ts`, `eventTranslator.ts` | Funcional com 4 RPCs e testes | Acentos ausentes em `mockData.ts`/`quotaMath.ts` e sobrecarga visual inicial | Corrigir acentuação, sanitizar URLs/inputs com `validators.ts`, manter saldo + linha do tempo limpos e mover blocos técnicos para accordions | **P1** | `[x]` Atendida em produção | `sepoliaReader.ts`, `validators.ts`, `VerifyQuotaSection.tsx` (bloco `12271184` + `RPC_ERROR_SEPARATED: true`) |
| **Mascote Lina & Capa do Time (`16:9` ≥ `1280×720`):** Integração completa com proporções/cores originais + capa para submissão | `public/lina/`, `video/public/lina/`, `docs/capa-time.png`, `Hero.tsx`, `TermTooltip.tsx`, `MarinaJourney.tsx`, `VerifyQuotaSection.tsx`, `CotaVivaPitch.tsx` | Apenas 4 poses usadas e sem imagem 16:9 do time | Kit completo (10 poses) e capa paisagem 16:9 ausentes | Instalar todas as 10 poses oficiais (`ola`, `avatar`, `cofrinho`, `pensando`, `alerta`, `comemorando`, `apontando`, `checklist`, `confiante`, `explicando`) preservando proporções/cores, criar capa `1920×1080` e sincronizar no vídeo | **P1** | `[x]` Atendida em todos os artefatos | `public/lina/*.png` (10 poses), `docs/capa-time.png` (`1920×1080` PNG), `src/components/LinaTip.tsx`, vídeo renderizado |
| **Itens 9.2, 9.5 & Consistência:** Repositório público, 0 copyleft, README, IA, validação com leigos e submissão | `README.md`, `docs/licencas.md`, `docs/declaracao-ia.md`, `docs/validacao.md`, `docs/submissao-plataforma.md`, `docs/edital-checklist.md` | Documentos anteriores à revisão | Vocabulário e textos precisam refletir exatamente o app/vídeo novos; `validacao.md` tinha tabela vazia `*(preencher)*` | Atualizar toda a documentação com a mesma definição, segurança, resultados reais de testes/Lighthouse e remover placeholders vazios | **P2** | `[x]` Atendida (falta apenas upload do MP4 + envio final) | `README.md`, `docs/validacao.md`, `docs/submissao-plataforma.md`, `docs/edital-checklist.md` |

---

## 4. Plano de Alterações Priorizado (Impacto × Esforço)

1. **Fase 1 (Base):** Criar matriz de conformidade e definir definição canônica única.
2. **Fase 2 (Segurança — P0):** `npm audit fix` (0 vulnerabilidades) + `validators.ts` + testes unitários/XSS + headers CSP/segurança em `vercel.json` + `.env.example` + `_update` em `CotaVivaToken.sol`.
3. **Fase 3 (Clareza & Carga Cognitiva — P0):** `TermTooltip.tsx` + `Accordion.tsx` + reformulação completa de `App.tsx`, `Header.tsx`, `Hero.tsx`, `MarinaJourney.tsx` e `VerifyQuotaSection.tsx`.
4. **Fase 4 (Deploy, E2E, Responsividade & Headers — P1):** Push → Vercel → testar fluxo E2E real sem erros de console no desktop e mobile (`375×812`), conferir headers HTTP e Lighthouse.
5. **Fase 5 (Vídeo & Narração Suave — P1):** Novo roteiro + áudio TTS frase a frase com pausas `350–600 ms` + novas capturas + render H.264/AAC verificada com `ffprobe`.
6. **Fase 6 (Consistência Final — P2):** Sincronizar `README.md`, `docs/seguranca.md`, `docs/validacao.md`, `docs/submissao-plataforma.md`, `docs/edital-checklist.md` e empurrar tudo ao GitHub.
