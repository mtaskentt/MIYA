// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title MIYAPresale
 * @notice Draft fixed-price MIYA sale for BNB Smart Chain.
 * @dev Accepts only the configured 18-decimal BEP-20 USDT token.
 *      This contract is not audited and must not be deployed or funded before
 *      independent review, final sale terms, legal review and explicit approval.
 */
contract MIYAPresale is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 private constant MIYA_UNIT = 1e8;
    uint256 private constant USDT_UNIT = 1e18;

    IERC20 public immutable miyaToken;
    IERC20 public immutable usdtToken;
    address public immutable treasury;
    uint256 public immutable priceUsdtPerMiya; // USDT smallest units per 1 whole MIYA
    uint256 public immutable saleAllocation;   // MIYA smallest units
    uint256 public immutable buyerCap;         // MIYA smallest units; must be > 0
    uint256 public immutable saleStart;
    uint256 public immutable saleEnd;

    uint256 public totalMiyaSold;
    uint256 public totalUsdtRaised;
    bool public saleStarted;
    bool public salePaused;
    bool public saleClosed;

    mapping(address => uint256) public purchased;

    event SaleOpened();
    event SalePaused();
    event SaleClosed();
    event Purchased(address indexed buyer, uint256 usdtPaid, uint256 miyaReceived);
    event UnsoldTokensWithdrawn(address indexed recipient, uint256 amount);

    constructor(
        address initialOwner,
        address miya,
        address usdt,
        address treasuryAddress,
        uint256 price,
        uint256 allocation,
        uint256 perBuyerCap,
        uint256 startTime,
        uint256 endTime
    ) Ownable(initialOwner) {
        require(miya != address(0) && usdt != address(0), "MIYA: zero token");
        require(treasuryAddress != address(0), "MIYA: zero treasury");
        require(miya != usdt, "MIYA: tokens must differ");
        require(price > 0, "MIYA: zero price");
        require(allocation > 0, "MIYA: zero allocation");
        require(perBuyerCap > 0, "MIYA: zero buyer cap");
        require(startTime > block.timestamp, "MIYA: start must be future");
        require(endTime > startTime, "MIYA: invalid sale period");

        miyaToken = IERC20(miya);
        usdtToken = IERC20(usdt);
        treasury = treasuryAddress;
        priceUsdtPerMiya = price;
        saleAllocation = allocation;
        buyerCap = perBuyerCap;
        saleStart = startTime;
        saleEnd = endTime;
    }

    function openSale() external onlyOwner {
        require(!saleStarted && !saleClosed, "MIYA: cannot open");
        saleStarted = true;
        emit SaleOpened();
    }

    function pauseSale() external onlyOwner {
        require(saleStarted && !saleClosed && !salePaused, "MIYA: cannot pause");
        salePaused = true;
        emit SalePaused();
    }

    function closeSale() external onlyOwner {
        require(saleStarted && !saleClosed, "MIYA: cannot close");
        saleClosed = true;
        salePaused = true;
        emit SaleClosed();
    }

    function quote(uint256 usdtAmount) public view returns (uint256 miyaAmount) {
        require(usdtAmount > 0, "MIYA: zero payment");
        miyaAmount = (usdtAmount * MIYA_UNIT) / priceUsdtPerMiya;
        require(miyaAmount > 0, "MIYA: payment too small");
    }

    function buy(uint256 usdtAmount) external nonReentrant {
        require(saleStarted && !salePaused && !saleClosed, "MIYA: sale inactive");
        require(block.timestamp >= saleStart && block.timestamp <= saleEnd, "MIYA: outside sale");
        uint256 miyaAmount = quote(usdtAmount);

        require(totalMiyaSold + miyaAmount <= saleAllocation, "MIYA: allocation exceeded");
        require(purchased[msg.sender] + miyaAmount <= buyerCap, "MIYA: buyer cap exceeded");
        require(miyaToken.balanceOf(address(this)) >= miyaAmount, "MIYA: insufficient inventory");

        uint256 treasuryBefore = usdtToken.balanceOf(treasury);
        usdtToken.safeTransferFrom(msg.sender, treasury, usdtAmount);
        require(
            usdtToken.balanceOf(treasury) - treasuryBefore == usdtAmount,
            "MIYA: unsupported payment token"
        );

        miyaToken.safeTransfer(msg.sender, miyaAmount);
        purchased[msg.sender] += miyaAmount;
        totalMiyaSold += miyaAmount;
        totalUsdtRaised += usdtAmount;

        emit Purchased(msg.sender, usdtAmount, miyaAmount);
    }

    function withdrawUnsold(address recipient) external onlyOwner nonReentrant {
        require(saleClosed || block.timestamp > saleEnd, "MIYA: sale not ended");
        require(recipient != address(0), "MIYA: zero recipient");
        uint256 remaining = miyaToken.balanceOf(address(this));
        require(remaining > 0, "MIYA: no unsold tokens");
        miyaToken.safeTransfer(recipient, remaining);
        emit UnsoldTokensWithdrawn(recipient, remaining);
    }
}
