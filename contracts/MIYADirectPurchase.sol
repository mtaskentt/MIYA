// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

// MIYA continuous direct-purchase contract.
// Buyers pay Binance-Peg BSC-USD (USDT on BSC) directly to the project treasury.
// MIYA is delivered in the same transaction from the treasury's approved balance.
// No presale window, per-wallet cap, or sale-end function is included.

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {IERC20Metadata} from "@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Math} from "@openzeppelin/contracts/utils/math/Math.sol";

contract MIYADirectPurchase is ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 public constant MIYA_SCALE = 1e8;
    // 0.00001 USDT expressed in 18-decimal payment-token base units.
    uint256 public constant PRICE_PER_MIYA_USDT = 1e13;
    // Uses the full 60B direct-public-purchase allocation from the general project wallet; the separate 15B reward allocation is excluded.
    uint256 public constant MAX_INVENTORY = 60_000_000_000 * MIYA_SCALE;

    uint256 public totalSold;

    IERC20 public immutable miya;
    IERC20 public immutable paymentToken;
    address public immutable treasury;

    event Purchased(
        address indexed buyer,
        uint256 usdtAmount,
        uint256 miyaAmount,
        address indexed treasury
    );

    constructor(address miyaToken, address paymentTokenAddress, address treasuryAddress) {
        require(miyaToken != address(0), "MIYA: zero token");
        require(paymentTokenAddress != address(0), "MIYA: zero payment");
        require(treasuryAddress != address(0), "MIYA: zero treasury");
        require(miyaToken.code.length > 0, "MIYA: token has no code");
        require(paymentTokenAddress.code.length > 0, "MIYA: payment has no code");
        require(IERC20Metadata(miyaToken).decimals() == 8, "MIYA: decimals must be 8");
        require(IERC20Metadata(paymentTokenAddress).decimals() == 18, "MIYA: payment decimals must be 18");

        miya = IERC20(miyaToken);
        paymentToken = IERC20(paymentTokenAddress);
        treasury = treasuryAddress;
    }

    function quoteMiyaOut(uint256 usdtAmount) public pure returns (uint256) {
        require(usdtAmount > 0, "MIYA: zero payment");
        return Math.mulDiv(usdtAmount, MIYA_SCALE, PRICE_PER_MIYA_USDT);
    }

    function buy(uint256 usdtAmount, uint256 minMiyaOut)
        external
        nonReentrant
        returns (uint256 miyaAmount)
    {
        miyaAmount = quoteMiyaOut(usdtAmount);
        require(miyaAmount > 0, "MIYA: payment too small");
        require(miyaAmount >= minMiyaOut, "MIYA: slippage");
        require(totalSold + miyaAmount <= MAX_INVENTORY, "MIYA: inventory exhausted");
        totalSold += miyaAmount;

        uint256 treasuryPaymentBefore = paymentToken.balanceOf(treasury);
        uint256 buyerMiyaBefore = miya.balanceOf(msg.sender);

        paymentToken.safeTransferFrom(msg.sender, treasury, usdtAmount);
        require(
            paymentToken.balanceOf(treasury) - treasuryPaymentBefore == usdtAmount,
            "MIYA: fee-on-transfer payment"
        );

        miya.safeTransferFrom(treasury, msg.sender, miyaAmount);
        require(
            miya.balanceOf(msg.sender) - buyerMiyaBefore == miyaAmount,
            "MIYA: incorrect token delivery"
        );

        emit Purchased(msg.sender, usdtAmount, miyaAmount, treasury);
    }
}
