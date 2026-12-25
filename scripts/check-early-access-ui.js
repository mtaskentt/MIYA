const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("early-access.html", "utf8");
const inlineScripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((match) => match[1])
  .filter((source) => source.trim().length > 0);

assert.ok(inlineScripts.length >= 2, "Expected the language and wallet inline scripts");

for (const [index, source] of inlineScripts.entries()) {
  assert.doesNotThrow(() => new Function(source), "Inline script " + (index + 1) + " must parse");
}

assert.match(html, /const PURCHASE_CONTRACT_ADDRESS = ""/, "Purchase contract address must remain unset before deployment");
assert.match(html, /id="approve-usdt"[^>]*disabled/, "USDT approval must start disabled");
assert.match(html, /id="buy-miya"[^>]*disabled/, "MIYA purchase must start disabled");
assert.match(html, /chain!==BSC_CHAIN_ID/, "The wallet flow must enforce BSC Chain ID 56");
assert.match(html, /accountsChanged/, "The page must refresh on wallet account changes");
assert.match(html, /Do not send funds/, "The page must warn users not to send funds");

console.log("MIYA early-access UI safety and inline-script checks passed.");
