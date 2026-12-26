"use strict";

const fs = require("node:fs");
const path = require("node:path");

const root = process.cwd();
const output = path.join(root, "dist");
const publicFiles = [
  "index.html",
  "early-access.html",
  "miya-allocation.json",
  "roadmap.html",
  "add-to-metamask.html",
  "wallet-check.html",
  "wallet-diagnostic.html",
  "wallet-connect-v2.html",
  "favicon.svg",
  "a_close_up_studio_style_highly_detailed_realist.png",
  "file_00000000a67c81f49ade29f87597103f.png",
  "miya-metamask.jpg",
  "vendor/ethers-6.18.0.umd.min.js",
  "vendor/ethers-LICENSE.txt",
  "robots.txt",
  "sitemap.xml"
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const relativePath of publicFiles) {
  const source = path.join(root, relativePath);
  if (!fs.existsSync(source) || !fs.statSync(source).isFile()) {
    throw new Error("Required public website file is missing: " + relativePath);
  }
  const destination = path.join(output, relativePath);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

for (const forbidden of ["contracts", "test", "node_modules", ".github", "package-lock.json", "SECURITY-THREAT-MODEL.md"]) {
  if (fs.existsSync(path.join(output, forbidden))) {
    throw new Error("Non-public repository content leaked into Pages artifact: " + forbidden);
  }
}

console.log("MIYA Pages artifact prepared from " + publicFiles.length + " allow-listed files.");
