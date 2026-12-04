// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CotaVivaToken
 * @notice Contrato didatico ERC-20 (6 decimais) para o Desafio 05 do Hacklab Glina 2026.
 *         Representa cotas ficticias de demonstracao em rede de teste (Ethereum Sepolia).
 */
contract CotaVivaToken is ERC20, Ownable {
    mapping(address => bool) public approvedInvestor;
    mapping(address => bool) public jurisdictionBlocked;

    event QuotaIssued(address indexed investor, uint256 quotaUnits, uint256 brlCents, uint256 usdCents);
    event QuotaRedeemed(address indexed investor, uint256 quotaUnits, uint256 oraclePriceUsdCents);
    event TransferBlocked(address indexed from, address indexed to, uint256 quotaUnits, string reasonCode);

    error RecipientNotApproved(address recipient);
    error RecipientJurisdictionBlocked(address recipient);

    constructor(address initialOwner)
        ERC20("Cota Viva Demo (Ficticio)", "COTAVIVA")
        Ownable(initialOwner)
    {
        approvedInvestor[initialOwner] = true;
    }

    function decimals() public pure override returns (uint8) {
        return 6;
    }

    function setApprovedInvestor(address account, bool status) external onlyOwner {
        approvedInvestor[account] = status;
    }

    function setJurisdictionBlocked(address account, bool blocked) external onlyOwner {
        jurisdictionBlocked[account] = blocked;
    }

    /// @notice Emite cotas para uma carteira aprovada (cenario ficticio de demonstracao).
    function mintQuota(address investor, uint256 quotaUnits, uint256 brlCents, uint256 usdCents) external onlyOwner {
        if (!approvedInvestor[investor]) revert RecipientNotApproved(investor);
        if (jurisdictionBlocked[investor]) revert RecipientJurisdictionBlocked(investor);
        _mint(investor, quotaUnits);
        emit QuotaIssued(investor, quotaUnits, brlCents, usdCents);
    }

    /// @notice Resgata (queima) cotas de uma carteira e registra o preco ficticio do oraculo no evento.
    function redeemQuota(uint256 quotaUnits, uint256 oraclePriceUsdCents) external {
        _burn(msg.sender, quotaUnits);
        emit QuotaRedeemed(msg.sender, quotaUnits, oraclePriceUsdCents);
    }

    /// @notice Transfere cotas apenas entre carteiras aprovadas; caso contrario registra o motivo sem mover saldo.
    function tryTransferWithAudit(address to, uint256 quotaUnits) external returns (bool) {
        if (jurisdictionBlocked[to]) {
            emit TransferBlocked(msg.sender, to, quotaUnits, "JURISDICTION_BLOCKED");
            return false;
        }
        if (!approvedInvestor[to]) {
            emit TransferBlocked(msg.sender, to, quotaUnits, "RECIPIENT_KYC_PENDING");
            return false;
        }
        _transfer(msg.sender, to, quotaUnits);
        return true;
    }
}
