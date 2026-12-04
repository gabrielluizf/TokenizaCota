# Deploy do Contrato na Rede de Teste (Ethereum Sepolia)

## 1. Situação atual (o app já funciona hoje)

O Edital e o guia oficial do Desafio 05 permitem publicar um contrato próprio na rede de teste **ou** consultar um contrato público existente:
> *"Publique um contrato fictício de cotas em rede de teste (ou use um contrato público existente)"* (`desafios.js`).

Por isso, o **Cota Viva** já vem configurado por padrão para consultar um contrato ERC-20 real de **6 decimais** implantado na **Ethereum Sepolia**:
- **Rede:** Ethereum Sepolia (`chainId: 11155111`)
- **Contrato público padrão:** `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` (6 decimais — compatível com a mesma escala `1_000_000` das cotas do cenário)
- **Explorador:** [sepolia.etherscan.io/address/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238](https://sepolia.etherscan.io/address/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238)

Se você quiser também publicar o **contrato exclusivo `CotaVivaToken.sol`** (com os eventos específicos `QuotaIssued`, `TransferBlocked` e `QuotaRedeemed`), siga o passo a passo abaixo.

---

## 2. Quanto de Sepolia ETH você precisa

- **Valor recomendado de faucet:** **`0,03 a 0,05 Sepolia ETH`** (cobre o deploy do `CotaVivaToken` + 5 transações de demonstração: aprovação, emissão, transferência, bloqueio e resgate, com folga).
- **Faucets gratuitos (rede de teste):**
  - [Google Cloud Web3 Sepolia Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)
  - [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia)
  - [Sepolia PoW Faucet](https://sepolia-faucet.pk910.de/)

---

## 3. Como gerar carteira descartável e publicar (Windows PowerShell)

> **Segurança:** use uma carteira descartável criada só para testnet e passe a chave **apenas por variável de ambiente da sessão**. Nunca grave a chave em arquivo do repositório.

```powershell
# 1. Entre na pasta contracts e instale as dependencias
cd contracts
npm install

# 2. Gere uma carteira descartavel de testnet (nao salva nada em disco)
node -e "const { generatePrivateKey, privateKeyToAccount } = require('viem/accounts'); const pk = generatePrivateKey(); console.log('ENDERECO:', privateKeyToAccount(pk).address); console.log('CHAVE (copie para sessao):', pk);"

# 3. Envie 0,03 a 0,05 Sepolia ETH de um faucet para o ENDERECO acima

# 4. Defina a chave SOMENTE na sessao atual do PowerShell
$env:SEPOLIA_DEPLOYER_PRIVATE_KEY = "0xSUA_CHAVE_DESCARTAVEL_AQUI"

# 5. Compile e publique + execute as 4 operacoes de demonstracao
npm run compile
npm run deploy:sepolia
```

---

## 4. Como apontar o app para o seu contrato próprio

Após o deploy, crie um arquivo `.env` na raiz (ignorado pelo `.gitignore`) ou configure as variáveis de ambiente na **Vercel**:

```env
VITE_SEPOLIA_CONTRACT_ADDRESS=0xENDERECO_DO_SEU_CONTRATO
VITE_SEPOLIA_START_BLOCK=NUMERO_DO_BLOCO_DO_DEPLOY
```

---

## 5. Registro do Deploy (preencher caso execute o deploy próprio)

| Campo | Valor |
| :--- | :--- |
| **Rede / Chain ID** | Ethereum Sepolia (`11155111`) |
| **Contrato ativo padrão** | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` (ou endereço próprio pós-deploy) |
| **Hash do deploy** | *(preencher após `npm run deploy:sepolia`, se optar por contrato próprio)* |
| **Link no Etherscan Sepolia** | https://sepolia.etherscan.io/address/0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238 |
