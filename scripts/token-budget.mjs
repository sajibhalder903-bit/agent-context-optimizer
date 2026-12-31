#!/usr/bin/env node
/**
 * token-budget.mjs — Estimate token count & cost of a file or directory before passing to an AI agent.
 * Usage: node scripts/token-budget.mjs <file-or-dir>
 * Built by BizAIPro (https://bizaipro.com/)
 */

import fs from "node:fs";
import path from "node:path";

const target = path.resolve(process.argv[2] || ".");
const IGNORE = new Set(["node_modules", ".git", ".next", "dist", "build"]);

function getFiles(p) {
  const stat = fs.statSync(p);
  if (stat.isFile()) return [p];
  const out = [];
  for (const entry of fs.readdirSync(p, { withFileTypes: true })) {
    if (IGNORE.has(entry.name)) continue;
    const full = path.join(p, entry.name);
    if (entry.isDirectory()) out.push(...getFiles(full));
    else out.push(full);
  }
  return out;
}

const files = getFiles(target);
let totalChars = 0;
const top = [];

for (const f of files) {
  try {
    const stat = fs.statSync(f);
    if (stat.size > 1_000_000) continue;
    const txt = fs.readFileSync(f, "utf8");
    totalChars += txt.length;
    top.push({ file: path.relative(process.cwd(), f), tokens: Math.ceil(txt.length / 4) });
  } catch {
    // skip binary/unreadable
  }
}

top.sort((a, b) => b.tokens - a.tokens);
const totalTokens = Math.ceil(totalChars / 4);

console.log(`Total Files: ${files.length}`);
console.log(`Estimated Tokens (~4 chars/token): ${totalTokens.toLocaleString()}`);
console.log(`\nTop 10 Heaviest Files (Candidates for line-range reading or pruning):`);
for (const item of top.slice(0, 10)) {
  console.log(`- ${item.file}: ~${item.tokens.toLocaleString()} tokens`);
}
