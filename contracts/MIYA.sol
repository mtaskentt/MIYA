// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

// MIYA token contract — deployed on BNB Smart Chain; source verified on BscScan.
// Build dependency recorded in package-lock.json: OpenZeppelin Contracts v5.0.2 (ERC20).
// Local automated tests have passed in GitHub Actions; this is not an independent security audit.
// No further deployment, token transfer, sale, liquidity or trading is authorized by this source file.

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MIYA is ERC20 {
    uint8 private constant TOKEN_DECIMALS = 8;
    uint256 private constant TOKEN_UNIT = 10 ** TOKEN_DECIMALS;

    uint256 public constant TOTAL_SUPPLY = 100_000_000_000 * TOKEN_UNIT;
    uint256 public constant FOUNDER_ALLOCATION = 25_000_000_000 * TOKEN_UNIT;
    uint256 public constant PROJECT_ALLOCATION = 75_000_000_000 * TOKEN_UNIT;

    constructor(address founderWallet, address projectWallet)
        ERC20("MIYA", "MIYA")
    {
        require(founderWallet != address(0), "MIYA: founder is zero");
        require(projectWallet != address(0), "MIYA: project is zero");
        require(founderWallet != projectWallet, "MIYA: wallets must differ");

        _mint(founderWallet, FOUNDER_ALLOCATION);
        _mint(projectWallet, PROJECT_ALLOCATION);
    }

    function decimals() public pure override returns (uint8) {
        return TOKEN_DECIMALS;
    }
}
