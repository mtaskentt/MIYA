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
assert.ok(!html.includes("@metamask/connect-evm"), "Live purchase page must not depend on an external MetaMask connection SDK");
assert.ok(!html.includes("createEVMClient"), "Live purchase page must use MetaMask's injected provider directly");
assert.match(html, /window\.location\.href="https:\/\/link\.metamask\.io\/dapp\//, "Mobile handoff must open MetaMask only after the user presses Connect");
assert.ok(html.includes('walletProvider.request({method:"eth_requestAccounts"})'), "Connect must request wallet permission directly from MetaMask's injected provider");
assert.ok(html.includes('handoff.searchParams.set("mm-opened","1")'), "MetaMask handoff must mark the return visit to avoid looping");
assert.ok(html.includes('if(handoff && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)){'), "The MetaMask app return must automatically request the wallet connection");
assert.ok(html.includes('walletProvider.on?.("chainChanged",handleWalletChain)'), "The selected MetaMask provider must refresh network state without reloading the page");
assert.ok(html.includes('walletProvider.on?.("accountsChanged",handleWalletAccounts)'), "The selected MetaMask provider must refresh account state without reloading the page");
assert.ok(html.includes("wallet_switchEthereumChain"), "Wallet flow must offer switching to BNB Smart Chain");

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


assert.ok(html.includes('window.location.href="https://link.metamask.io/dapp/'), "Android Chrome must open the official MetaMask app handoff after the user taps Connect");
assert.match(html, /if\(isMobileBrowser\)\{\s*walletProvider=findMetaMaskProvider\(\);\s*if\(!walletProvider\)\{/, "Mobile browsers must hand off to MetaMask immediately when no provider is injected");
assert.match(html, /else\{\s*walletProvider=await waitForMetaMask\(12000\);\s*\}/, "Desktop browsers may wait for a delayed injected MetaMask provider");
assert.match(html, /mobile-handoff-start/, "The immediate mobile MetaMask handoff must be diagnosable");
assert.match(html, /id="disconnect-wallet"[^>]*hidden/, "A disconnect control must exist and start hidden until a wallet is connected");
assert.match(html, /wallet_revokePermissions/, "Disconnect must request MetaMask account-permission revocation");
assert.match(html, /async function disconnectWallet\(\)/, "The disconnect control must have a dedicated handler");
assert.match(html, /\$\("disconnect-wallet"\)\.addEventListener\("click",disconnectWallet\)/, "The disconnect control must be wired to its handler");
assert.match(html, /\$\("disconnect-wallet"\)\.hidden=false/, "The disconnect control must become visible after successful connection");
assert.match(html, /clearWalletSession\(\)/, "Disconnected account state must be cleared from the purchase page");

assert.ok(html.includes('handoff.searchParams.set("mm-opened","1")'), "The app handoff must mark the return visit");
assert.ok(html.includes('history.replaceState(null,"",cleanUrl.pathname+cleanUrl.search+cleanUrl.hash)'), "The handoff marker must be removed from the visible URL");
assert.ok(html.includes('if(handoff && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent))'), "The automatic connection request must only run on a mobile handoff return");
assert.ok(!html.includes("connectRequest") && !html.includes("toggleWallet") && !html.includes("useAccounts") && !html.includes("@metamask/connect-evm") && !html.includes("createEVMClient"), "The live page must contain only the direct MetaMask provider flow");
assert.ok(!html.includes("wallet-connect-v2") && !html.includes("wallet-diagnostic"), "Experimental wallet test pages must not be referenced by the live purchase page");

console.log("MIYA purchase page and clean MetaMask handoff checks passed.");

assert.match(html, /function findMetaMaskProvider\(\)/, "MetaMask provider discovery must select MetaMask when multiple providers are injected");
assert.match(html, /ethereum#initialized/, "Wallet readiness must listen for late provider injection");
assert.match(html, /setInterval\(check,250\)/, "Wallet readiness must retry provider detection for delayed injection");
assert.match(html, /waitForMetaMask\(20000\)/, "Mobile handoff return must wait for MetaMask provider readiness");
assert.match(html, /let connectPromise=null/, "Duplicate wallet connection requests must be serialized");
assert.match(html, /connectSilently\(\)/, "Account and network changes must reconcile wallet state without a full page reload");
assert.match(html, /walletProvider\.on\?\.\("chainChanged",handleWalletChain\)/, "Selected MetaMask provider must own network listeners");
assert.match(html, /walletProvider\.on\?\.\("accountsChanged",handleWalletAccounts\)/, "Selected MetaMask provider must own account listeners");
assert.match(html, /if\(connectPromise\)return connectPromise/, "Repeated taps must reuse the active connection request");
assert.doesNotMatch(html, /window\.ethereum\.on\("chainChanged",\(\)=>window\.location\.reload\(\)\)/, "Wallet changes must not force a full page reload");

const pagesBuild = fs.readFileSync("scripts/prepare-pages.js", "utf8");
assert.match(pagesBuild, /"wallet-check\.html"/, "The explicit read-only wallet test page may remain public");
assert.doesNotMatch(pagesBuild, /"wallet-connect-test\.html"|"wallet-legacy-test\.html"/, "Experimental legacy wallet test pages must not be included in the Pages artifact");
assert.match(pagesBuild, /const publicFiles = \[/, "Pages deployment must use an explicit public-file allowlist");
assert.match(html, /const walletDiag=\(event,detail=""\)=>/, "Wallet flow must provide diagnostic event logging without exposing wallet addresses");
