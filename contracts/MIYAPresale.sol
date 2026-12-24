// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {IERC20Metadata} from "@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title MIYAPresale
 * @notice Draft fixed-price MIYA sale with escrowed payment and pull-based claims.
 * @dev Intended for BNB Smart Chain and an 18-decimal payment token.
 *      This contract is not audited and must not be deployed or funded before
 *      independent review, final sale terms, legal review and explicit approval.
 */
contract MIYAPresale is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 private constant MIYA_UNIT = 1e8;
    uint256 private constant BNB_CHAIN_ID = 56;
    address private constant APPROVED_BEP20_USDT = address(uint160(0x55d398326f99059ff775485246999027b3197955));

    IERC20 public immutable miyaToken;
    IERC20 public immutable usdtToken;
    address public immutable treasury;
    uint256 public immutable priceUsdtPerMiya; // payment token smallest units per 1 whole MIYA
    uint256 public immutable saleAllocation;   // MIYA smallest units
    uint256 public immutable buyerCap;         // MIYA smallest units; must be > 0
    uint256 public immutable saleStart;
    uint256 public immutable saleEnd;

    uint256 public totalMiyaCommitted;
    uint256 public totalMiyaClaimed;
    uint256 public totalUsdtEscrowed;
    bool public saleStarted;
    bool public salePaused;
    bool public saleFinalized;
    bool public saleCancelled;
    bool public proceedsWithdrawn;

    mapping(address => uint256) public purchased;
    mapping(address => uint256) public contributions;
    mapping(address => bool) public tokensClaimed;
    mapping(address => bool) public refunded;

    event SaleOpened();
    event SalePaused();
    event SaleResumed();
    event SaleFinalized();
    event SaleCancelled();
    event Purchased(address indexed buyer, uint256 usdtPaid, uint256 miyaReserved);
    event TokensClaimed(address indexed buyer, uint256 miyaAmount);
    event RefundClaimed(address indexed buyer, uint256 usdtAmount);
    event ProceedsWithdrawn(address indexed treasury, uint256 usdtAmount);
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
        require(block.chainid == BNB_CHAIN_ID, "MIYA: wrong chain");
        require(usdt == APPROVED_BEP20_USDT, "MIYA: payment token address not approved");
        require(miya != address(0) && usdt != address(0), "MIYA: zero token");
        require(treasuryAddress != address(0), "MIYA: zero treasury");
        require(miya != usdt, "MIYA: tokens must differ");
        require(IERC20Metadata(miya).decimals() == 8, "MIYA: token decimals must be 8");
        require(IERC20Metadata(usdt).decimals() == 18, "MIYA: payment decimals must be 18");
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
        require(!saleStarted && !saleFinalized && !saleCancelled, "MIYA: cannot open");
        saleStarted = true;
        emit SaleOpened();
    }

    function pauseSale() external onlyOwner {
        require(saleStarted && !saleFinalized && !saleCancelled && !salePaused, "MIYA: cannot pause");
        salePaused = true;
        emit SalePaused();
    }

    function unpauseSale() external onlyOwner {
        require(saleStarted && salePaused && !saleFinalized && !saleCancelled, "MIYA: cannot unpause");
        require(block.timestamp <= saleEnd, "MIYA: sale ended");
        salePaused = false;
        emit SaleResumed();
    }

    function finalizeSale() external {
        require(saleStarted && !saleFinalized && !saleCancelled, "MIYA: cannot finalize");
        // Anyone may finalize after the deadline so buyers are not trapped if
        // the owner becomes unavailable. Early sell-out finalization remains
        // owner-controlled.
        if (block.timestamp <= saleEnd) {
            require(msg.sender == owner(), "MIYA: only owner before end");
            require(totalMiyaCommitted == saleAllocation, "MIYA: sale not complete");
        }
        saleFinalized = true;
        salePaused = true;
        emit SaleFinalized();
    }

    function cancelSale() external onlyOwner {
        require(saleStarted && !saleFinalized && !saleCancelled, "MIYA: cannot cancel");
        saleCancelled = true;
        salePaused = true;
        emit SaleCancelled();
    }

    function quote(uint256 usdtAmount) public view returns (uint256 miyaAmount) {
        require(usdtAmount > 0, "MIYA: zero payment");
        uint256 numerator = usdtAmount * MIYA_UNIT;
        require(numerator % priceUsdtPerMiya == 0, "MIYA: payment amount not exact");
        miyaAmount = numerator / priceUsdtPerMiya;
        require(miyaAmount > 0, "MIYA: payment too small");
    }

    function buy(uint256 usdtAmount) external nonReentrant {
        require(saleStarted && !salePaused && !saleFinalized && !saleCancelled, "MIYA: sale inactive");
        require(block.timestamp >= saleStart && block.timestamp <= saleEnd, "MIYA: outside sale");
        uint256 miyaAmount = quote(usdtAmount);

        require(totalMiyaCommitted + miyaAmount <= saleAllocation, "MIYA: allocation exceeded");
        require(purchased[msg.sender] + miyaAmount <= buyerCap, "MIYA: buyer cap exceeded");
        require(miyaToken.balanceOf(address(this)) >= saleAllocation, "MIYA: inventory not funded");

        uint256 balanceBefore = usdtToken.balanceOf(address(this));
        usdtToken.safeTransferFrom(msg.sender, address(this), usdtAmount);
        require(
            usdtToken.balanceOf(address(this)) - balanceBefore == usdtAmount,
            "MIYA: unsupported payment token"
        );

        purchased[msg.sender] += miyaAmount;
        contributions[msg.sender] += usdtAmount;
        totalMiyaCommitted += miyaAmount;
        totalUsdtEscrowed += usdtAmount;

        emit Purchased(msg.sender, usdtAmount, miyaAmount);
    }

    function claimTokens() external nonReentrant {
        require(saleFinalized && !saleCancelled, "MIYA: sale not finalized");
        uint256 amount = purchased[msg.sender];
        require(amount > 0 && !tokensClaimed[msg.sender], "MIYA: nothing to claim");
        tokensClaimed[msg.sender] = true;
        totalMiyaClaimed += amount;
        miyaToken.safeTransfer(msg.sender, amount);
        emit TokensClaimed(msg.sender, amount);
    }

    function claimRefund() external nonReentrant {
        require(saleCancelled && !saleFinalized, "MIYA: sale not cancelled");
        uint256 amount = contributions[msg.sender];
        require(amount > 0 && !refunded[msg.sender], "MIYA: nothing to refund");
        refunded[msg.sender] = true;
        contributions[msg.sender] = 0;
        usdtToken.safeTransfer(msg.sender, amount);
        emit RefundClaimed(msg.sender, amount);
    }

    function withdrawProceeds() external onlyOwner nonReentrant {
        require(saleFinalized && !saleCancelled && !proceedsWithdrawn, "MIYA: proceeds unavailable");
        proceedsWithdrawn = true;
        uint256 amount = usdtToken.balanceOf(address(this));
        require(amount > 0, "MIYA: no proceeds");
        usdtToken.safeTransfer(treasury, amount);
        emit ProceedsWithdrawn(treasury, amount);
    }

    function withdrawUnsold(address recipient) external onlyOwner nonReentrant {
        require(saleFinalized || saleCancelled, "MIYA: sale not resolved");
        require(recipient != address(0), "MIYA: zero recipient");
        uint256 balance = miyaToken.balanceOf(address(this));
        // Keep every unclaimed buyer allocation reserved. Claimed tokens are
        // no longer reserved, so this remains safe across repeated withdrawals.
        uint256 reservedForBuyers = saleCancelled ? 0 : totalMiyaCommitted - totalMiyaClaimed;
        require(balance >= reservedForBuyers, "MIYA: buyer inventory deficit");
        uint256 remaining = balance - reservedForBuyers;
        require(remaining > 0, "MIYA: no unsold tokens");
        miyaToken.safeTransfer(recipient, remaining);
        emit UnsoldTokensWithdrawn(recipient, remaining);
    }
}
