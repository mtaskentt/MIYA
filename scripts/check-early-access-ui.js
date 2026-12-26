const assert = require("node:assert/strict");
const fs = require("node:fs");
const allocation = require("../miya-allocation.json");

const html = fs.readFileSync("early-access.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim().length > 0);

assert.ok(scripts.length >= 1, "Expected the purchase wallet script");
for (const [index, source] of scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), "Inline script " + (index + 1) + " must parse");
}

assert.match(html, /const SALE="0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e"/, "Deployed sale contract must be configured");
assert.match(html, /const MIYA="0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC"/, "Official MIYA token must be configured");
assert.match(html, /const PAYMENT="0x55d398326f99059fF775485246999027B3197955"/, "BSC-USD payment token must be configured");
assert.match(html, /const TREASURY="0x0e3336559279168e6942bc44783cd137f64b5f9b"/, "Project treasury must be configured");
assert.equal(allocation.rewardsReserve, "14000000000", "The configured rewards reserve must remain exactly 14B MIYA until deliberately changed");
assert.equal(allocation.purchaseInventory, "60000000000", "The configured purchase inventory must remain exactly 60B MIYA");
assert.equal(BigInt(allocation.purchaseInventory) + BigInt(allocation.rewardsReserve), 74_000_000_000n, "Current treasury purchase inventory plus rewards reserve must equal 74B MIYA");
assert.equal(allocation.rewardsDistributed, "1000000000", "The 1B rewards gift must be tracked outside the treasury allocation");
assert.equal(BigInt(allocation.purchaseInventory) + BigInt(allocation.rewardsReserve) + BigInt(allocation.rewardsDistributed), 75_000_000_000n, "Current treasury allocation plus the 1B distributed rewards gift must reconcile to the original 75B project allocation");
assert.match(html, /fetch\("\.\/miya-allocation\.json"/, "Purchase page must load the central allocation configuration");
assert.match(html, /MAX=BigInt\(config\.purchaseInventory\)\*SCALE/, "Purchase page must derive sale inventory from the central configuration");
assert.match(html, /REWARDS=BigInt\(config\.rewardsReserve\)\*SCALE/, "Purchase page must derive rewards reserve from the central configuration");
assert.doesNotMatch(html, /15\s*milyar|15B rewards reserve/i, "Purchase page must not retain the stale 15B reserve");
assert.match(html, /chainId/, "Wallet flow must enforce the BNB Smart Chain network");
assert.match(html, /allowance\(TREASURY,SALE\)/, "Treasury MIYA allowance must be checked");
assert.match(html, /allowance\(account,SALE\)/, "Buyer payment allowance must be checked");
assert.match(html, /function buy\(uint256,uint256\)/, "Deployed purchase ABI must be used");
assert.match(html, /function findMetaMaskProvider\\(\\)/, "Wallet flow must detect the injected MetaMask provider");
assert.match(html, /window\\.ethereum/, "Wallet flow must use the browser-injected provider");
assert.match(html, /location\\.href="https:\\/\\/link\\.metamask\\.io\\/dapp\\/"\\+dappUrl/, "Chrome fallback must use the official MetaMask dapp deeplink");
assert.match(html, /eth_requestAccounts/, "Wallet connection must request explicit account permission");
assert.match(html, /wallet_switchEthereumChain/, "Wallet flow must offer switching to BNB Smart Chain");
assert.match(html, /function attachProviderListeners\\(\\)/, "Wallet flow must attach provider event listeners");
assert.match(html, /walletProvider\\.on\\?\\.\\("chainChanged",chainId=>\\{/, "Chain changes must be handled without interrupting the connection flow");
assert.match(html, /walletProvider\\.on\\?\\.\\("accountsChanged",accounts=>\\{/, "Account changes and disconnects must be handled");
assert.match(html, /walletProvider\\.request\\(\\{method:"eth_accounts"\\}\\)/, "Previously authorized wallet sessions must be restored when available");
assert.doesNotMatch(html, /@metamask\\/connect-evm/, "The old SDK runtime must not remain in the updated wallet flow");

assert.match(html, /src="vendor\/ethers-6\.18\.0\.umd\.min\.js"/, "Browser ethers runtime must be served from the MIYA origin");
assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/ethers/, "Browser ethers must not be loaded from a third-party CDN");
assert.match(html, /Never send tokens manually/, "Manual transfer warning must be present");
assert.match(html, /id="buy-miya"[^>]*disabled/, "Purchase must start disabled");
assert.match(html, /payment\.approve\(SALE,a\)/, "Buyer approval must be limited to the exact entered payment amount");
assert.match(html, /await approval\.wait\(\)/, "Purchase flow must wait for on-chain approval confirmation");
assert.match(html, /sale\.buy\(a,quote\)/, "Purchase must use the current on-chain quote as minimum output");
assert.match(html, /if\(allow>0n\)/, "Existing allowance must be reset before requesting a new exact allowance");
assert.match(html, /rel="noopener noreferrer"/, "External links opened in a new tab must be isolated");
assert.doesNotMatch(html, /id="approve-usdt"/, "The current UI must not expose an obsolete separate approval button");



console.log("MIYA live purchase UI checks passed.");

assert.doesNotMatch(html, /risk-ack|risk-box|Important risk information/i, "Purchase page must not show a risk notice or mandatory acknowledgement");
assert.match(html, /const disable=\(b\)=>\{\$\("buy-miya"\)\.disabled=b;\}/, "Buy button must not be gated by a risk acknowledgement checkbox");
