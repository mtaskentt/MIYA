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
assert.ok(html.includes("async function initMetaMaskConnect()"), "Wallet flow must initialize the official MetaMask Connect EVM client");
assert.ok(html.includes("@metamask/connect-evm@2.1.1"), "Wallet flow must use the pinned MetaMask Connect EVM package");
assert.ok(html.includes("createEVMClient"), "Wallet flow must create a MetaMask Connect client");
assert.ok(html.includes("mobile:{useDeeplink:true}"), "Mobile browsers must use MetaMask Connect native deeplink transport");
assert.ok(!html.includes("preferredOpenLink"), "Mobile browser deeplinks must not be overridden by a custom popup handoff");
assert.ok(!html.includes("pendingOpenWindow"), "The handoff must not redirect a reserved about:blank tab");
assert.ok(html.includes("evmClient.getProvider()"), "Wallet flow must use the provider supplied by MetaMask Connect");
assert.ok(html.includes('client.connect({chainIds:[CHAIN]})'), "Wallet connection must request the BNB Smart Chain session");
assert.ok(html.includes("const client=evmClient||await initMetaMaskConnect();"), "A pre-initialized client must connect synchronously from the user gesture without an unnecessary await");
assert.ok(html.includes("evmClient.disconnect()"), "Wallet flow must support disconnecting the MetaMask Connect session");
assert.ok(html.includes('walletProvider.request({method:"eth_accounts"})'), "Previously authorized wallet sessions must be restored when available");
assert.ok(html.includes('walletProvider.on?.("chainChanged",chainId=>{'), "Chain changes must be handled without interrupting the connection flow");
assert.ok(html.includes('walletProvider.on?.("accountsChanged",accounts=>{'), "Account changes and disconnects must be handled");
assert.ok(html.includes("wallet_switchEthereumChain"), "Wallet flow must offer switching to BNB Smart Chain");
assert.ok(!html.includes("function findMetaMaskProvider()"), "Legacy injected-provider-only detection must not remain");
assert.ok(!html.includes("https://link.metamask.io/dapp/"), "Legacy forced MetaMask in-app browser redirect must not remain");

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


const connectV2 = fs.readFileSync("wallet-connect-v2.html", "utf8");
const connectV2Scripts = [...connectV2.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim().length > 0);
assert.equal(connectV2Scripts.length, 1, "Expected one isolated clean MetaMask Connect script");
for (const [index, source] of connectV2Scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), "MetaMask Connect v2 script " + (index + 1) + " must parse");
}
assert.match(connectV2, /@metamask\\/connect-evm@2\\.1\\.1/, "Clean test must use the pinned official MetaMask Connect EVM package");
assert.match(connectV2, /client\\.connect\\(\\{ chainIds: \\[CHAIN_ID\\] \\}\\)/, "Connect must request BNB Smart Chain");
assert.match(connectV2, /wallet-connect-v2\\.html/, "Dapp metadata must use the isolated test URL");
assert.doesNotMatch(connectV2, /eth_sendTransaction|personal_sign|approve\\(|sale\\.buy|const SALE/i, "Isolated test must not contain transaction, signature, approval, or sale logic");
assert.match(fs.readFileSync("scripts/prepare-pages.js", "utf8"), /"wallet-connect-v2\\.html"/, "The clean connection test must be included in the Pages allow-list");

const diagnostic = fs.readFileSync("wallet-diagnostic.html", "utf8");
const diagnosticScripts = [...diagnostic.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim().length > 0);
assert.ok(diagnosticScripts.length === 1, "Expected one isolated diagnostic script");
for (const [index, source] of diagnosticScripts.entries()) {
  assert.doesNotThrow(() => new Function(source), "Diagnostic script " + (index + 1) + " must parse");
}
assert.match(diagnostic, /@metamask\/connect-evm@2\.1\.1/, "Diagnostic must test the same pinned MetaMask Connect SDK");
assert.match(diagnostic, /AŞAMA 1\/4/, "Diagnostic must expose SDK loading stage");
assert.match(diagnostic, /AŞAMA 2\/4/, "Diagnostic must expose client creation stage");
assert.match(diagnostic, /AŞAMA 3\/4/, "Diagnostic must expose wallet connection stage");
assert.match(diagnostic, /20 saniyedir sonuçlanmadı/, "Diagnostic must detect a stalled connection request");
assert.doesNotMatch(diagnostic, /eth_sendTransaction|personal_sign|eth_sign|approve\(|sale\.buy|paymentToken|const SALE/i, "Diagnostic must not contain transaction, signature, approval or sale logic");
assert.match(fs.readFileSync("scripts/prepare-pages.js", "utf8"), /"wallet-diagnostic\.html"/, "The isolated diagnostic page must be included in the Pages allow-list");
console.log("MIYA wallet diagnostic checks passed.");
