# Guia Pronto para Submissão — Plataforma `hacklabglina.com/times` (Aba "Meu projeto")

Copie e cole os **7 campos obrigatórios** abaixo (Item 9.2 do Edital) até as **23h59 de 04/12/2026** e confirme que a plataforma exibiu o selo **"Projeto enviado"**.

---

## (i) Nome do projeto
`Cota Viva — O Recibo Vivo no Livro Público`

---

## (ii) Resumo do projeto
> Cota é a sua fatia de um investimento dividido entre várias pessoas — como um pedaço igual de um imóvel comprado em grupo. Cota tokenizada é essa mesma fatia registrada como um recibo digital numerado em um cartório público na internet, onde você mesmo confere o que é seu sem depender de ninguém.
>
> O Cota Viva ensina esse ciclo completo em menos de 3 minutos em três etapas: (1) "Entenda em 1 min", com analogia cotidiana e glossário clicável para iniciantes; (2) "Simular na prática", acompanhando Marina na emissão (R$ 5.000 -> 98,32 cotas), transferência para Lucas (30 cotas), bloqueio preventivo de Carlos (cadastro pendente) e resgate a US$ 9,20 (R$ 3.127,70 líquidos); e (3) "Verifique sua cota", consultando ao vivo saldo e eventos de um contrato ERC-20 na Ethereum Sepolia com 1 clique, sem login e sem MetaMask, com link direto para o Etherscan e separação explícita entre erro de rede e saldo zero.

---

## (iii) Link público para o vídeo pitch (até 3 minutos)
`LINK-PUBLICO-DO-VIDEO` *(subir `video/out/hacklab-glina-cota-viva.mp4` como Público ou Não listado no YouTube/Drive e testar em aba anônima antes de enviar)*

---

## (iv) Link para o código-fonte em repositório público
`https://github.com/gabrielluizf/TokenizaCota`

---

## (v) Link da demo (aplicação em funcionamento no navegador)
`https://cota-viva.vercel.app`

---

## (vi) Detalhes do projeto (documentação técnica)
```text
O QUE É E O QUE A SOLUÇÃO FAZ
- Definição para leigos: cota é sua fatia de um investimento dividido em grupo; cota tokenizada é essa fatia registrada como um recibo digital numerado em um cartório público na internet para conferência direta.
- Aba "Entenda em 1 min": explica acima da dobra o que é, o que o investidor ganha, como funciona em 3 passos e traz um exemplo numérico concreto com glossário inline (TermTooltip) e divulgação progressiva (Accordion).
- Aba "Simular na prática" (Jornada da Marina): fluxo guiado em 4 etapas (Nasce -> Muda de mão -> Regra que barra -> É resgatada), cálculos financeiros exatos em BigInt (6 decimais) e toggle opcional "Ver por dentro" desligado por padrão.
- Aba "Verifique sua cota" (Anexo I): leitura ao vivo via JSON-RPC público com fallback entre 4 RPCs da Ethereum Sepolia sobre o contrato 0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238, traduzindo eventos Transfer para português simples com link 1-clique para o Etherscan Sepolia, reconciliação saldo × eventos e separação clara entre erro de rede e saldo zero.

COMO TESTAR (ZERO LOGIN E ZERO INSTALAÇÃO)
1. Acesse https://cota-viva.vercel.app em janela anônima.
2. Leia o resumo inicial em 5 segundos e clique nos termos pontilhados para abrir o glossário inline.
3. Clique em "Simular na prática com a Marina" para percorrer os 4 passos (R$ 5.000 -> 98,32 cotas -> 30 para Lucas -> bloqueio de Carlos -> resgate).
4. Clique em "Verifique sua cota" e teste os 4 botões de 1 clique (Carteira ativa na Sepolia, Carteira zerada, Snapshot local e Simular falha de rede).

SEGURANÇA, LICENÇAS E TESTES REALIZADOS
- Segurança web: npm audit na raiz com 0 vulnerabilidades, sanitização contra XSS/injeção (validators.ts), CSP restritiva + X-Frame-Options + X-Content-Type-Options + HSTS em vercel.json, zero segredos no código/Git (.env.example) e contrato CotaVivaToken.sol endurecido com _update().
- Licenças permissivas (zero copyleft): Vite + React 18 (MIT), TypeScript (Apache-2.0), Tailwind CSS (MIT), Framer Motion (MIT), Lucide React (ISC), Viem (MIT); código próprio sob licença MIT (auditoria em docs/licencas.md).
- Testes automatizados (Vitest): 4 suítes / 13 testes passando (quotaMath, validators, eventTranslator, sepoliaReader).
- ESLint + TypeScript/Vite build: 0 erros.
- Teste E2E (mobile 375x812 e desktop 1440x900) e Lighthouse em produção documentados em docs/validacao.md e docs/seguranca.md.

DADOS FICTÍCIOS E LIMITAÇÕES
- Cenário fictício, apenas demonstração; não é recomendação de investimento nem oferta de produto real da Glina.
- Taxas (IOF 0,38%, spread 1,00%, tarifa R$ 15,00), câmbio (R$ 5,00/USD) e Oráculo (US$ 9,20 / 10,00 / 10,80) são parâmetros didáticos fictícios.
- A consulta ao vivo na Sepolia lê os últimos 10.000 blocos em janelas de 2.000 blocos para manter resposta rápida em RPCs públicos gratuitos.
```

---

## (vii) Declaração de uso de inteligência artificial
```text
Declaramos que utilizamos ferramentas de inteligência artificial generativa exclusivamente como apoio ao desenvolvimento:
1) Antigravity / Gemini (Google Deepmind): apoio à revisão de clareza para público leigo, arquitetura em React/TypeScript/Tailwind, leitor Ethereum Sepolia em Viem, sanitização de entradas e cabeçalhos de segurança, contrato didático CotaVivaToken.sol, testes unitários em Vitest, roteiro e composição Remotion do vídeo pitch (isolada em video/).
2) Voz neural pt-BR-FranciscaNeural (via pacote MIT msedge-tts em ambiente temporário para geração do áudio do vídeo pitch em PT-BR).
3) Todo o código, cálculos financeiros em BigInt, auditoria de vulnerabilidades (npm audit = 0), auditoria de licenças (0 copyleft), verificação na testnet Sepolia, teste E2E e build de produção foram revisados, executados e validados pela equipe. Nenhuma chave privada ou dado pessoal real foi inserido nas ferramentas ou no repositório.
```
