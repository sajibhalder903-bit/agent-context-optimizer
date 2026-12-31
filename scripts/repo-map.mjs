#!/usr/bin/env node
/**
 * repo-map.mjs — Generate a compact, token-efficient structural map of any codebase.
 * Cuts initial AI agent exploration from ~50,000 tokens down to ~1,500 tokens.
 * Usage: node scripts/repo-map.mjs [targetDir] [--max-depth=4]
 * Built by BizAIPro (https://bizaipro.com/)
 */

import fs from "node:fs";
import path from "node:path";

const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  "coverage",
  ".turbo",
  "__pycache__",
  ".venv",
]);

const targetDir = path.resolve(process.argv[2] || ".");
const depthArg = process.argv.find((a) => a.startsWith("--max-depth="));
const maxDepth = depthArg ? Math.max(1, Number(depthArg.split("=")[1]) || 4) : 4;

const lines = [];
let fileCount = 0;

function walk(dir, depth, prefix = "") {
  if (depth > maxDepth) return;
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  entries.sort((a, b) => {
    if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  for (const entry of entries) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      lines.push(`${prefix}${entry.name}/`);
      walk(fullPath, depth + 1, `${prefix}  `);
    } else {
      fileCount++;
      const ext = path.extname(entry.name);
      let hint = "";
      if ([".ts", ".tsx", ".js", ".mjs", ".py"].includes(ext)) {
        try {
          const content = fs.readFileSync(fullPath, "utf8").slice(0, 4000);
          const exports = [...content.matchAll(/export\s+(?:async\s+)?(?:function|const|class|interface|type)\s+([A-Za-z0-9_]+)/g)]
            .map((m) => m[1])
            .slice(0, 5);
          if (exports.length > 0) hint = ` -> [${exports.join(", ")}]`;
        } catch {
          // ignore unreadable files
        }
      }
      lines.push(`${prefix}${entry.name}${hint}`);
    }
  }
}

walk(targetDir, 1);
const output = lines.join("\n");
const approxTokens = Math.ceil(output.length / 4);

console.log(`# Repo Map: ${path.basename(targetDir)} (${fileCount} files, ~${approxTokens} tokens)\n`);
console.log(output);
