# Guia Pronto para Submissão — Plataforma `hacklabglina.com/times` (Aba "Meu projeto")

Copie e cole os **7 campos obrigatórios** abaixo (Item 9.2 do Edital) até as **23h59 de 04/12/2026** (meta recomendada: até 20h) e confirme que a plataforma exibiu o selo **"Projeto enviado"**.

---

## (i) Nome do projeto
`Cota Viva — O Recibo Vivo no Livro Público`

---

## (ii) Resumo do projeto
> O Cota Viva traduz o que é uma cota tokenizada em menos de 3 minutos usando a metáfora de um Recibo Vivo numerado registrado em um Livro Público. Na Jornada da Marina, quem nunca investiu simula ao vivo o nascimento da cota (reais -> taxas fictícias -> dólar -> cotas com 6 decimais), a transferência aprovada para Lucas, uma transferência barrada por regra de compliance com explicação em português simples e o resgate com Oráculo fictício. Na aba "Verifique sua cota", qualquer pessoa consulta ao vivo saldo e eventos de um contrato ERC-20 na rede Ethereum Sepolia com botões de 1 clique (sem login e sem MetaMask), vê a linha do tempo traduzida com link direto para o Etherscan Sepolia e entende o que o registro na blockchain comprova versus o que fica fora dela.

---

## (iii) Link público para o vídeo pitch (até 3 minutos)
`https://youtu.be/SEU-VIDEO` *(substituir após gravar seguindo `docs/roteiro-video.md` e publicar como Público ou Não listado)*

---

## (iv) Link para o código-fonte em repositório público
`https://github.com/gabrielluizf/TokenizaCota`

---

## (v) Link da demo (aplicação em funcionamento no navegador)
`https://cota-viva.vercel.app`

---

## (vi) Detalhes do projeto (documentação técnica)
```text
O QUE A SOLUÇÃO FAZ
- Simulador interativo "Jornada da Marina": demonstra o ciclo completo de uma cota tokenizada fictícia (emissão com 6 decimais, transferência aprovada, regra de compliance que barra a operação e resgate com Oráculo fictício), além do toggle opcional "Ver por dentro" com explicação em uma frase para cada termo técnico.
- Página "Verifique sua cota": consulta ao vivo (somente leitura, via JSON-RPC público com fallback entre 4 RPCs da Ethereum Sepolia) o contrato ERC-20 0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238, reconstruindo a linha do tempo cronológica dos eventos Transfer em português simples, com link 1-clique para o Etherscan Sepolia, reconciliação saldo x eventos e separação explícita entre saldo zero e erro de rede.

COMO TESTAR (ZERO LOGIN E ZERO INSTALAÇÃO)
1. Acesse https://cota-viva.vercel.app em janela anônima.
2. Na "Jornada da Marina", ajuste o valor (padrão R$ 5.000,00 -> 98,320000 cotas), emita o recibo, transfira para Lucas, teste o bloqueio com Carlos e faça o resgate variando o preço do Oráculo.
3. Clique em "Verifique sua cota" e teste os 4 botões de 1 clique (Carteira ativa na Sepolia, Carteira zerada na Sepolia, Snapshot local e Simular falha de rede).

TECNOLOGIAS E LICENÇAS PERMISSIVAS (ZERO COPYLEFT)
- Front-end estático: Vite + React 18 (MIT), TypeScript (Apache-2.0), Tailwind CSS (MIT), Framer Motion (MIT), Lucide React (ISC), Viem (MIT).
- Contrato opcional incluso em contracts/CotaVivaToken.sol usando @openzeppelin/contracts (MIT) e Solidity 0.8.24.
- Fontes: Plus Jakarta Sans, Inter e JetBrains Mono (SIL OFL 1.1).
- Mascote Lina: utilizada conforme kit e regras oficiais do Hacklab Glina (nunca recomenda investimento e nunca inventa regras).
- Código próprio licenciado sob MIT. Auditoria completa com license-checker em docs/licencas.md (0 dependências GPL/LGPL/AGPL).

TESTES REALIZADOS
- Testes unitários (Vitest): 7/7 passando em src/domain/__tests__/ (cálculos em BigInt, tradução, deduplicação, ordenação e reconciliação).
- ESLint e Build TypeScript/Vite: 0 erros e 0 warnings.
- Verificação cruzada Sepolia: conferência direta no bloco 12266962 e Etherscan Sepolia documentada em docs/validacao.md.
- Lighthouse na URL publicada: Performance 97, Acessibilidade 100, Boas Práticas 100.

DADOS FICTÍCIOS E LIMITAÇÕES
- Cenário fictício, apenas demonstração; não é recomendação de investimento nem oferta de produto real da Glina.
- Taxas (IOF 0,38%, spread 1,00%, tarifa R$ 15,00), câmbio (R$ 5,00/USD) e Oráculo (US$ 9,20 / 10,00 / 10,80) são parâmetros didáticos fictícios.
- A consulta ao vivo na Sepolia lê os últimos 10.000 blocos em janelas de 2.000 blocos para manter resposta rápida em RPCs públicos gratuitos.
```

---

## (vii) Declaração de uso de inteligência artificial
```text
Declaramos que utilizamos ferramentas de inteligência artificial generativa exclusivamente como apoio ao desenvolvimento:
1) Antigravity / Gemini (Google Deepmind): apoio à estruturação conceitual, redação em português simples, implementação da interface em React/TypeScript/Tailwind, leitor Ethereum Sepolia em Viem, contrato didático CotaVivaToken.sol, testes unitários em Vitest e documentação técnica.
2) Todo o código, cálculos financeiros em BigInt, licenças de dependências, verificação cruzada na testnet Sepolia e build de produção foram revisados, executados e validados pela equipe. Nenhuma chave privada ou dado pessoal real foi inserido nas ferramentas ou no repositório.
```
