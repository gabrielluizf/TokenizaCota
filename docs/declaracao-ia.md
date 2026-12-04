# Declaração de Uso de Inteligência Artificial (Item 9.2 vii e 9.4 do Edital)

Em cumprimento aos itens **9.2 (vii)** e **9.4** do Edital nº 01/2026 do Hacklab Glina, declaramos de forma transparente o uso de ferramentas de inteligência artificial generativa na criação do projeto **Cota Viva**:

## 1. Ferramentas utilizadas e finalidade

| Ferramenta | Finalidade no projeto | Supervisão humana e validação |
| :--- | :--- | :--- |
| **Antigravity / Gemini (Google Deepmind)** | Apoio à estruturação conceitual, redação em português simples, escrita de código front-end (React/TypeScript/Tailwind), módulo de leitura Sepolia (`viem`), contrato `CotaVivaToken.sol`, suíte de testes unitários, composição Remotion e documentação. | Todo o código foi revisado pela equipe, validado por `eslint`, `tsc -b`, `vite build`, testes unitários (`vitest`) e verificação cruzada real na rede Ethereum Sepolia. |
| **Microsoft Edge Neural TTS (`msedge-tts` · `pt-BR-FranciscaNeural`)** | Síntese da narração em português do Brasil do vídeo pitch (`2m19s`, ritmo calmo `140 ppm` com pausas de pontuação), normalizada em `-16 LUFS` e sincronizada com legendas embutidas. | Texto de narração 100% escrito e conferido pela equipe contra o código real e os documentos do Edital. |

## 2. Declarações obrigatórias

- A equipe compreende integralmente toda a arquitetura, o código-fonte, os cálculos em `bigint` e o funcionamento da leitura na rede de teste Sepolia.
- Nenhuma informação confidencial, chave privada ou dado pessoal real foi inserido nas ferramentas de IA ou no repositório.
- Os termos das ferramentas utilizadas permitem a disponibilização pública em repositório MIT e a cessão/licenciamento prevista no Item 13 do Edital.
