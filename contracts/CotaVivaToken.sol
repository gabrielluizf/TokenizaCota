// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title CotaVivaToken
 * @notice Contrato didatico ERC-20 (6 decimais, @openzeppelin/contracts v5) para o Desafio 05 do Hacklab Glina 2026.
 *         Representa cotas ficticias de demonstracao EXCLUSIVA em rede de teste (Ethereum Sepolia).
 *         Nao realiza chamadas externas durante transferencias/emissoes/resgates (imune a reentrancia).
 */
contract CotaVivaToken is ERC20, Ownable {
    mapping(address => bool) public approvedInvestor;
    mapping(address => bool) public jurisdictionBlocked;

    event QuotaIssued(address indexed investor, uint256 quotaUnits, uint256 brlCents, uint256 usdCents);
    event QuotaRedeemed(address indexed investor, uint256 quotaUnits, uint256 oraclePriceUsdCents);
    event TransferBlocked(address indexed from, address indexed to, uint256 quotaUnits, string reasonCode);

    error ZeroAddress();
    error ZeroAmount();
    error RecipientNotApproved(address recipient);
    error RecipientJurisdictionBlocked(address recipient);

    constructor(address initialOwner)
        ERC20("Cota Viva Demo (Ficticio)", "COTAVIVA")
        Ownable(initialOwner)
    {
        if (initialOwner == address(0)) revert ZeroAddress();
        approvedInvestor[initialOwner] = true;
    }

    function decimals() public pure override returns (uint8) {
        return 6;
    }

    function setApprovedInvestor(address account, bool status) external onlyOwner {
        if (account == address(0)) revert ZeroAddress();
        approvedInvestor[account] = status;
    }

    function setJurisdictionBlocked(address account, bool blocked) external onlyOwner {
        if (account == address(0)) revert ZeroAddress();
        jurisdictionBlocked[account] = blocked;
    }

    /// @notice Emite cotas para uma carteira aprovada (cenario ficticio de demonstracao).
    function mintQuota(address investor, uint256 quotaUnits, uint256 brlCents, uint256 usdCents) external onlyOwner {
        if (investor == address(0)) revert ZeroAddress();
        if (quotaUnits == 0) revert ZeroAmount();
        _mint(investor, quotaUnits);
        emit QuotaIssued(investor, quotaUnits, brlCents, usdCents);
    }

    /// @notice Resgata (queima) cotas da carteira chamadora e registra o preco ficticio do oraculo.
    function redeemQuota(uint256 quotaUnits, uint256 oraclePriceUsdCents) external {
        if (quotaUnits == 0) revert ZeroAmount();
        _burn(msg.sender, quotaUnits);
        emit QuotaRedeemed(msg.sender, quotaUnits, oraclePriceUsdCents);
    }

    /// @notice Tenta transferir cotas entre carteiras aprovadas; em caso de bloqueio, registra motivo sem reverter.
    function tryTransferWithAudit(address to, uint256 quotaUnits) external returns (bool) {
        if (to == address(0)) revert ZeroAddress();
        if (quotaUnits == 0) revert ZeroAmount();

        if (jurisdictionBlocked[to]) {
            emit TransferBlocked(msg.sender, to, quotaUnits, "JURISDICTION_BLOCKED");
            return false;
        }
        if (!approvedInvestor[to]) {
            emit TransferBlocked(msg.sender, to, quotaUnits, "RECIPIENT_KYC_PENDING");
            return false;
        }
        if (balanceOf(msg.sender) < quotaUnits) {
            emit TransferBlocked(msg.sender, to, quotaUnits, "INSUFFICIENT_BALANCE");
            return false;
        }

        _transfer(msg.sender, to, quotaUnits);
        return true;
    }

    /// @dev Garante que transfer() e transferFrom() padroes tambem respeitem KYC e jurisdicao (exceto burn para address(0)).
    function _update(address from, address to, uint256 value) internal override {
        if (to != address(0)) {
            if (jurisdictionBlocked[to]) revert RecipientJurisdictionBlocked(to);
            if (!approvedInvestor[to]) revert RecipientNotApproved(to);
        }
        super._update(from, to, value);
    }
}
