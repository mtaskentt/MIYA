const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("early-access.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1].replace(/^import\s+\{[^}]+\}\s+from\s+["'][^"']+["'];?\s*/m, ""))
  .filter((source) => source.trim().length > 0);

assert.ok(scripts.length >= 1, "Expected the purchase wallet script");
for (const [index, source] of scripts.entries()) {
  assert.doesNotThrow(() => new Function(source), "Inline script " + (index + 1) + " must parse");
}

assert.match(html, /const SALE="0x8d53FE0318C7266B67b6026e7c8b45FDE5F5da7e"/, "Deployed sale contract must be configured");
assert.match(html, /const MIYA="0xeb02D114DED45F5e8C1d46A3041F6b693Da890EC"/, "Official MIYA token must be configured");
assert.match(html, /const PAYMENT="0x55d398326f99059fF775485246999027B3197955"/, "BSC-USD payment token must be configured");
assert.match(html, /const TREASURY="0x0e3336559279168e6942bc44783cd137f64b5f9b"/, "Project treasury must be configured");
assert.match(html, /const MAX=60000000000n\*SCALE/, "Sale inventory must be fixed at 60B MIYA");
assert.doesNotMatch(html, /miya-allocation\.json|rewardsReserve|rewardsDistributed|REWARDS|loadAllocationConfig/i, "Purchase page must not track reward allocations or distributions");
assert.match(html, /treasuryBalance<remaining/, "Treasury balance must cover only remaining sale inventory");
assert.doesNotMatch(html, /remaining\+REWARDS|reward reserve|ödül rezerv/i, "Purchase verification must not include a reward reserve");
assert.match(html, /Satın alma güvenlik için kapatıldı/, "Insufficient inventory warning must remain generic");
assert.match(html, /chainId/, "Wallet flow must enforce BNB Smart Chain");
assert.match(html, /allowance\(TREASURY,SALE\)/, "Treasury MIYA allowance must be checked");
assert.match(html, /allowance\(account,SALE\)/, "Buyer payment allowance must be checked");
assert.match(html, /function buy\(uint256,uint256\)/, "Deployed purchase ABI must be used");

assert.match(html, /@metamask\/connect-evm@2\.1\.1\/\+esm/, "Official MetaMask Connect EVM dependency must be pinned");
assert.match(html, /createEVMClient\(/, "Wallet flow must initialize MetaMask Connect EVM");
assert.match(html, /supportedNetworks:\{\s*"0x38":"https:\/\/bsc-dataseed\.bnbchain\.org"/, "BSC RPC must be explicitly configured");
assert.match(html, /client\.connect\(\{chainIds:\[CHAIN\]\}\)/, "Wallet flow must use MetaMask Connect's cross-platform connect API");
assert.match(html, /client\.getProvider\(\)/, "Contract calls must use MetaMask Connect's EIP-1193 provider");
assert.match(html, /id="open-metamask-app"[^>]*href="https:\/\/link\.metamask\.io\/dapp\/mtaskentt\.github\.io\/MIYA\/early-access\.html"[^>]*hidden/, "Android desktop-site mode must offer an explicit user-initiated MetaMask app link");
assert.match(html, /function isAndroidDesktopSite\(\)/, "Desktop-site fallback must be limited to small touch screens using a wide viewport");
assert.match(html, /if\(isAndroidDesktopSite\(\)\)\{[\s\S]*?window\.location\.assign\("https:\/\/link\.metamask\.io\/dapp\/mtaskentt\.github\.io\/MIYA\/early-access\.html"\)/, "The existing connect button must open the MetaMask app directly on Android desktop-site mode");
assert.doesNotMatch(html, /id="open-metamask-app"/, "No second MetaMask app button may be added");
assert.match(html, /if\(isAndroidDesktopSite\(\)\)\{\s*\$\("open-metamask-app"\)\.hidden=false/, "The MetaMask app link must only be revealed after the connect button is tapped");
assert.doesNotMatch(html, /window\.location\.href\s*=\s*["']https:\/\/link\.metamask\.io/, "MetaMask app handoff must never happen automatically");
assert.doesNotMatch(html, /mm-opened|eth_requestAccounts/, "Manual injected permission flow must remain removed");
assert.match(html, /walletProvider\.on\?\.\("chainChanged",handleWalletChain\)/, "Network changes must refresh wallet state");
assert.match(html, /walletProvider\.on\?\.\("accountsChanged",handleWalletAccounts\)/, "Account changes must refresh wallet state");
assert.match(html, /await evmClient\.disconnect\(\)/, "Disconnect must revoke the MetaMask Connect session");
assert.match(html, /id="disconnect-wallet"[^>]*hidden/, "Disconnect control must start hidden");
assert.match(html, /async function disconnectWallet\(\)/, "Disconnect control must have a dedicated handler");
assert.match(html, /\$\("disconnect-wallet"\)\.addEventListener\("click",disconnectWallet\)/, "Disconnect control must be wired");
assert.match(html, /\$\("disconnect-wallet"\)\.hidden=false/, "Disconnect control must appear after connection");
assert.match(html, /let connectPromise=null/, "Duplicate connection requests must be serialized");
assert.match(html, /if\(connectPromise\)return connectPromise/, "Repeated taps must reuse the active request");
assert.match(html, /connectSilently\(\)/, "Account and network changes must reconcile wallet state");
assert.doesNotMatch(html, /window\.ethereum\.on\("chainChanged",\(\)=>window\.location\.reload\(\)\)/, "Wallet changes must not force a reload");

assert.match(html, /src="vendor\/ethers-6\.18\.0\.umd\.min\.js"/, "Ethers runtime must be served from MIYA origin");
assert.doesNotMatch(html, /cdn\.jsdelivr\.net\/npm\/ethers/, "Ethers must not be loaded from a third-party CDN");
assert.match(html, /Never send tokens manually/, "Manual transfer warning must be present");
assert.match(html, /id="buy-miya"[^>]*disabled/, "Purchase must start disabled");
assert.match(html, /payment\.approve\(SALE,a\)/, "Buyer approval must be limited to exact entered amount");
assert.match(html, /await approval\.wait\(\)/, "Purchase must wait for on-chain approval");
assert.match(html, /sale\.buy\(a,quote\)/, "Purchase must use current on-chain quote");
assert.match(html, /if\(allow>0n\)/, "Existing allowance must be reset before a new exact allowance");
assert.match(html, /rel="noopener noreferrer"/, "External links opened in a new tab must be isolated");
assert.doesNotMatch(html, /id="approve-usdt"/, "Obsolete separate approval button must not exist");
assert.doesNotMatch(html, /risk-ack|risk-box|Important risk information/i, "Purchase page must not show a risk notice or mandatory acknowledgement");
assert.match(html, /const disable=\(b\)=>\{\$\("buy-miya"\)\.disabled=b;\}/, "Buy button must not be gated by a risk acknowledgement");

const pagesBuild = fs.readFileSync("scripts/prepare-pages.js", "utf8");
assert.match(pagesBuild, /"wallet-check\.html"/, "Read-only wallet test page may remain public");
assert.doesNotMatch(pagesBuild, /"wallet-connect-test\.html"|"wallet-legacy-test\.html"/, "Experimental wallet test pages must not be deployed");
assert.match(pagesBuild, /const publicFiles = \[/, "Pages deployment must use an explicit public-file allowlist");
assert.match(html, /const walletDiag=\(event,detail=""\)=>/, "Wallet diagnostics must not expose wallet addresses");

console.log("MIYA purchase UI and MetaMask Connect EVM checks passed.");
