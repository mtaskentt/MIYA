// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {IERC20Metadata} from "@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/** @notice Fixed-price MIYA sale with atomic direct delivery and direct treasury payment.
 * @dev Draft only; not audited, deployed, funded, or open for purchases. */
contract MIYAPresale is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;
    uint256 private constant MIYA_UNIT = 1e8;
    uint256 private constant BNB_CHAIN_ID = 56;
    uint256 public constant SALE_DURATION = 365 days;
    address private constant APPROVED_BEP20_USDT = 0x55d398326f99059fF775485246999027B3197955;

    IERC20 public immutable miyaToken;
    IERC20 public immutable usdtToken;
    address public immutable treasury;
    uint256 public immutable priceUsdtPerMiya;
    uint256 public immutable saleAllocation;
    uint256 public immutable buyerCap;
    uint256 public immutable saleStart;
    uint256 public immutable saleEnd;

    uint256 public totalMiyaCommitted;
    uint256 public totalUsdtReceived;
    bool public saleStarted;
    bool public salePaused;
    bool public saleFinalized;
    bool public saleCancelled;
    mapping(address => uint256) public purchased;

    event SaleOpened();
    event SalePaused();
    event SaleResumed();
    event SaleFinalized();
    event SaleCancelled();
    event Purchased(address indexed buyer, uint256 usdtPaid, uint256 miyaSent);
    event UnsoldTokensReturned(address indexed treasury, uint256 amount);

    constructor(address initialOwner, address miya, address usdt, address treasuryAddress,
        uint256 price, uint256 allocation, uint256 perBuyerCap, uint256 startTime, uint256 endTime)
        Ownable(initialOwner)
    {
        require(block.chainid == BNB_CHAIN_ID, "MIYA: wrong chain");
        require(usdt == APPROVED_BEP20_USDT, "MIYA: payment token address not approved");
        require(miya != address(0) && usdt != address(0), "MIYA: zero token");
        require(treasuryAddress != address(0), "MIYA: zero treasury");
        require(initialOwner == treasuryAddress, "MIYA: owner and treasury must match");
        require(miya != usdt, "MIYA: tokens must differ");
        require(IERC20Metadata(miya).decimals() == 8, "MIYA: token decimals must be 8");
        require(IERC20Metadata(usdt).decimals() == 18, "MIYA: payment decimals must be 18");
        require(price > 0, "MIYA: zero price");
        require(allocation > 0, "MIYA: zero allocation");
        require(perBuyerCap > 0, "MIYA: zero buyer cap");
        require(startTime > block.timestamp, "MIYA: start must be future");
        require(endTime == startTime + SALE_DURATION, "MIYA: sale must last 365 days");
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
        require(miyaToken.balanceOf(address(this)) >= saleAllocation, "MIYA: inventory not funded");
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

    function finalizeSale() external nonReentrant {
        require(saleStarted && !saleFinalized && !saleCancelled, "MIYA: cannot finalize");
        if (block.timestamp <= saleEnd) {
            require(msg.sender == owner(), "MIYA: only owner before end");
            require(totalMiyaCommitted == saleAllocation, "MIYA: sale not complete");
        }
        saleFinalized = true;
        salePaused = true;
        uint256 unsold = miyaToken.balanceOf(address(this));
        if (unsold > 0) {
            miyaToken.safeTransfer(treasury, unsold);
            emit UnsoldTokensReturned(treasury, unsold);
        }
        emit SaleFinalized();
    }

    // Once any purchase succeeds, cancellation is permanently disabled.
    function cancelSale() external onlyOwner nonReentrant {
        require(saleStarted && !saleFinalized && !saleCancelled, "MIYA: cannot cancel");
        require(totalMiyaCommitted == 0, "MIYA: purchases already completed");
        saleCancelled = true;
        salePaused = true;
        uint256 remaining = miyaToken.balanceOf(address(this));
        if (remaining > 0) {
            miyaToken.safeTransfer(treasury, remaining);
            emit UnsoldTokensReturned(treasury, remaining);
        }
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
        require(miyaAmount <= buyerCap, "MIYA: per-transaction cap exceeded");
        require(miyaToken.balanceOf(address(this)) >= saleAllocation - totalMiyaCommitted,
            "MIYA: inventory not funded");

        // Payment and token delivery are atomic: a failure in either transfer reverts both.
        uint256 treasuryBefore = usdtToken.balanceOf(treasury);
        usdtToken.safeTransferFrom(msg.sender, treasury, usdtAmount);
        require(usdtToken.balanceOf(treasury) - treasuryBefore == usdtAmount,
            "MIYA: unsupported payment token");
        miyaToken.safeTransfer(msg.sender, miyaAmount);

        purchased[msg.sender] += miyaAmount;
        totalMiyaCommitted += miyaAmount;
        totalUsdtReceived += usdtAmount;
        emit Purchased(msg.sender, usdtAmount, miyaAmount);
    }
}
