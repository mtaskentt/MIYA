// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

/// @dev Adversarial payment-token fixtures for local security tests only.
contract MockFalseReturnUSDT {
    function decimals() external pure returns (uint8) { return 18; }
    function balanceOf(address) external pure returns (uint256) { return 0; }
    function transferFrom(address, address, uint256) external pure returns (bool) { return false; }
}

/// @dev Simulates a non-standard ERC-20 that returns no data from transferFrom.
contract MockNoReturnUSDT {
    function decimals() external pure returns (uint8) { return 18; }
    function balanceOf(address) external pure returns (uint256) { return 0; }
    function transferFrom(address, address, uint256) external pure { }
}

/// @dev Attempts to call the sale contract recursively while the outer payment transfer is executing.
contract MockReentrantUSDT {
    mapping(address => uint256) public balanceOf;
    address public sale;
    bool public attemptReentry;
    bool public reentryBlocked;

    function decimals() external pure returns (uint8) { return 18; }

    function mint(address to, uint256 amount) external {
        balanceOf[to] += amount;
    }

    function configureReentry(address saleAddress, bool enabled) external {
        sale = saleAddress;
        attemptReentry = enabled;
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        require(balanceOf[from] >= amount, "Mock: insufficient balance");
        balanceOf[from] -= amount;
        balanceOf[to] += amount;

        if (attemptReentry) {
            (bool success,) = sale.call(
                abi.encodeWithSignature("buy(uint256,uint256)", 1, 0)
            );
            reentryBlocked = !success;
        }
        return true;
    }
}

/// @dev Charges a one-unit transfer fee so the sale's exact-received check can be tested.
contract MockFeeOnTransferUSDT {
    mapping(address => uint256) public balanceOf;

    function decimals() external pure returns (uint8) { return 18; }

    function mint(address to, uint256 amount) external {
        balanceOf[to] += amount;
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        require(balanceOf[from] >= amount, "Mock: insufficient balance");
        require(amount > 1, "Mock: amount too small");
        balanceOf[from] -= amount;
        balanceOf[to] += amount - 1;
        return true;
    }
}

/// @dev Reports a successful MIYA transfer without crediting the buyer.
contract MockShortDeliveryMIYA {
    function decimals() external pure returns (uint8) { return 8; }
    function balanceOf(address) external pure returns (uint256) { return 0; }
    function transferFrom(address, address, uint256) external pure returns (bool) { return true; }
}
