// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

// Test-only BEP-20 payment-token stand-in.
// This contract is used only by the local Hardhat suite; it is NOT the
// production BSC payment token and must never be deployed for the live sale.
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MockUSDT is ERC20 {
    constructor() ERC20("Mock Binance-Peg BSC-USD", "mUSDT") {}

    function decimals() public pure override returns (uint8) {
        return 18;
    }

    // Unrestricted minting is intentional and limited to local tests.
    function mint(address account, uint256 amount) external {
        _mint(account, amount);
    }
}
