// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

interface IERC20MIYA {
    function decimals() external view returns (uint8);
    function balanceOf(address account) external view returns (uint256);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

contract MIYADirectPurchase {
    uint256 public constant MIYA_SCALE = 1e8;
    uint256 public constant PRICE_PER_MIYA_USDT = 1e13;
    uint256 public constant MAX_INVENTORY = 60_000_000_000 * MIYA_SCALE;

    uint256 public totalSold;
    uint256 private locked = 1;

    IERC20MIYA public immutable miya;
    IERC20MIYA public immutable paymentToken;
    address public immutable treasury;

    event Purchased(address indexed buyer, uint256 usdtAmount, uint256 miyaAmount);

    modifier nonReentrant() {
        require(locked == 1, "Transaction locked");
        locked = 2;
        _;
        locked = 1;
    }

    constructor(address miyaToken, address paymentTokenAddress, address treasuryAddress) {
        require(miyaToken != address(0), "Zero MIYA address");
        require(paymentTokenAddress != address(0), "Zero payment address");
        require(treasuryAddress != address(0), "Zero treasury address");
        require(miyaToken.code.length > 0, "MIYA has no code");
        require(paymentTokenAddress.code.length > 0, "Payment has no code");
        require(IERC20MIYA(miyaToken).decimals() == 8, "MIYA decimals error");
        require(IERC20MIYA(paymentTokenAddress).decimals() == 18, "Payment decimals error");
        miya = IERC20MIYA(miyaToken);
        paymentToken = IERC20MIYA(paymentTokenAddress);
        treasury = treasuryAddress;
    }

    function quoteMiyaOut(uint256 usdtAmount) public pure returns (uint256) {
        require(usdtAmount > 0, "Zero payment");
        return usdtAmount * MIYA_SCALE / PRICE_PER_MIYA_USDT;
    }

    function buy(uint256 usdtAmount, uint256 minMiyaOut)
        external
        nonReentrant
        returns (uint256 miyaAmount)
    {
        miyaAmount = quoteMiyaOut(usdtAmount);
        require(miyaAmount > 0, "Payment too small");
        require(miyaAmount >= minMiyaOut, "Slippage");
        require(totalSold + miyaAmount <= MAX_INVENTORY, "Inventory exhausted");

        uint256 paymentBefore = paymentToken.balanceOf(treasury);
        uint256 miyaBefore = miya.balanceOf(msg.sender);
        totalSold += miyaAmount;

        require(paymentToken.transferFrom(msg.sender, treasury, usdtAmount), "Payment failed");
        require(
            paymentToken.balanceOf(treasury) - paymentBefore == usdtAmount,
            "Incorrect payment"
        );
        require(miya.transferFrom(treasury, msg.sender, miyaAmount), "MIYA transfer failed");
        require(
            miya.balanceOf(msg.sender) - miyaBefore == miyaAmount,
            "Incorrect MIYA delivery"
        );

        emit Purchased(msg.sender, usdtAmount, miyaAmount);
    }
}
