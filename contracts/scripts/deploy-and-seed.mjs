import hre from "hardhat";

/**
 * Faz deploy do CotaVivaToken na Sepolia e executa operacoes de demonstracao
 * com carteiras publicas de teste (sem chaves privadas no codigo-fonte).
 */
async function main() {
  const [deployer] = await hre.ethers.getSigners();
  if (!deployer) {
    throw new Error("Defina SEPOLIA_DEPLOYER_PRIVATE_KEY no ambiente antes de rodar.");
  }

  console.log("Deployer:", deployer.address);
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Saldo Sepolia ETH:", hre.ethers.formatEther(balance));

  const Factory = await hre.ethers.getContractFactory("CotaVivaToken");
  const token = await Factory.deploy(deployer.address);
  await token.waitForDeployment();

  const contractAddress = await token.getAddress();
  const deployTx = token.deploymentTransaction();
  console.log("CotaVivaToken implantado em:", contractAddress);
  console.log("Tx de deploy:", deployTx?.hash);

  // Carteiras de exemplo publicas (apenas endereco publico de demonstracao)
  const lucasDemo = "0x0000000000000000000000000000000000000102";
  const carlosPendente = "0x0000000000000000000000000000000000000103";

  // 1. Aprova Lucas e emite 98,320000 cotas (98_320_000 unidades minimas) para o deployer (Marina demo)
  await (await token.setApprovedInvestor(lucasDemo, true)).wait();
  await (await token.mintQuota(deployer.address, 98_320_000n, 500_000n, 98_320n)).wait();
  console.log("1) Emissao concluida: 98,320000 cotas");

  // 2. Transfere 30,000000 cotas para Lucas
  await (await token.tryTransferWithAudit(lucasDemo, 30_000_000n)).wait();
  console.log("2) Transferencia aprovada para Lucas: 30,000000 cotas");

  // 3. Tenta transferir 10,000000 cotas para Carlos (nao aprovado -> emite TransferBlocked)
  await (await token.tryTransferWithAudit(carlosPendente, 10_000_000n)).wait();
  console.log("3) Transferencia barrada registrada para Carlos");

  // 4. Resgata 18,320000 cotas
  await (await token.redeemQuota(18_320_000n, 1080n)).wait();
  console.log("4) Resgate parcial concluido: 18,320000 cotas");

  console.log("\nResumo para docs/deploy-contrato.md:");
  console.log(`VITE_SEPOLIA_CONTRACT_ADDRESS=${contractAddress}`);
  console.log(`Etherscan: https://sepolia.etherscan.io/address/${contractAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
