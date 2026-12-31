<div align="center">

# Agent Context Optimizer

[![GitHub Stars](https://img.shields.io/github/stars/sajibhalder903-bit/agent-context-optimizer?style=for-the-badge&color=1A8FE3)](https://github.com/sajibhalder903-bit/agent-context-optimizer/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald?style=for-the-badge)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=for-the-badge)](CONTRIBUTING.md)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-6F56EC?style=for-the-badge)](package.json)

**Cut AI coding agent token usage by 60–85% with a zero-dependency Repo Mapper, Token Budget CLI, Drop-in Rules Presets, and Multi-Agent Workflow Skills.**

Built for **Claude Code**, **Cursor**, **Gemini CLI**, **Codex**, and **Antigravity**—stop wasting context window on blind whole-file reads and repetitive exploration.

[Quick Start](#quick-start) • [Token Benchmark](#token-savings-benchmark) • [Agent Skills](#included-agent-skills) • [Live Companion Tools](https://bizaipro.com/tools)

</div>

---

## Why This Exists

AI coding agents burn **40,000–100,000+ tokens** just exploring a repository before writing a single line of code—leading to rate limits, context rot, and higher API bills.

**Agent Context Optimizer** gives your AI agent:
1. A **1-second `repo-map` CLI** that maps files + TypeScript/JS/Python exports in ~1,500 tokens.
2. A **`token-budget` CLI** to spot context-bloating files before feeding them to an LLM.
3. **Drop-in Rules (`AGENTS.md` / `CLAUDE.md` / `GEMINI.md` / `.cursorrules`)** and **6 Agent Skills** that enforce grep-first, line-range reading, parallel batching, and clean subagent handoffs.

---

## Token Savings Benchmark

| Workflow Step | Naive Agent Behavior | With `agent-context-optimizer` | Token Savings |
| :--- | :--- | :--- | :--- |
| Initial Repo Exploration | Reads 25+ full files (~48,000 tokens) | `node scripts/repo-map.mjs .` (~1,500 tokens) | **~96% saved** |
| Reading Target Logic | Reads entire 600-line file (~6,000 tokens) | `grep` + 80-line range read (~800 tokens) | **~86% saved** |
| Multi-File Audit | Sequential turns re-sending full history | Parallel subagent fan-out + <300-word summary | **~70% saved** |

---

## Quick Start

### 1. Generate a Compact Repo Map (Zero Dependencies)

```bash
git clone https://github.com/sajibhalder903-bit/agent-context-optimizer.git
node agent-context-optimizer/scripts/repo-map.mjs ./your-project
```

### 2. Check Token Budget & Heavy Files

```bash
node agent-context-optimizer/scripts/token-budget.mjs ./your-project
```

### 3. Drop the Rules Preset into Your Project

Copy [`presets/AGENTS.md`](presets/AGENTS.md) into your repo root as `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, or `.cursorrules`.

---

## Included Agent Skills & Workflows

| File | Purpose | Compatible With |
| :--- | :--- | :--- |
| [`skills/token-saving-protocol.md`](skills/token-saving-protocol.md) | Enforces grep-first, line-range reads, and parallel tool batching | Claude Code, Cursor, Gemini CLI, Codex |
| [`skills/context-window-hygiene.md`](skills/context-window-hygiene.md) | Subagent isolation & phase-boundary compaction rules | All Multi-Agent Frameworks |
| [`skills/parallel-subagent-orchestrator.md`](skills/parallel-subagent-orchestrator.md) | Fan-out / fan-in parallel subagent orchestration | Claude Code, Antigravity, Codex |
| [`skills/zero-bloat-code-reviewer.md`](skills/zero-bloat-code-reviewer.md) | High-signal security, correctness & performance PR review | All Coding Agents |
| [`skills/workflow-automation-builder.md`](skills/workflow-automation-builder.md) | Idempotent cron, webhook & CI automation patterns | DevOps & Growth Agents |
| [`skills/technical-seo-agent.md`](skills/technical-seo-agent.md) | Automated Technical SEO, `llms.txt`, schema & CWV checks | Next.js & SaaS Teams |
| [`workflows/pr-review-pipeline.md`](workflows/pr-review-pipeline.md) | 3-way parallel PR review pipeline (Security, Perf, SEO) | Multi-Agent Workflows |

---

## Free Browser-Local Companion Tools

Need to format, convert, or audit outputs without burning LLM tokens? Use these free 100% browser-local utilities on **[BizAIPro](https://bizaipro.com/)**:
- 🔍 **[Website SEO Audit](https://bizaipro.com/tools/seo-audit)** — Instant Core Web Vitals, canonical, schema & meta checks
- 🔄 **[CSV / JSON Converter](https://bizaipro.com/tools/csv-json-converter)** — Clean & convert agent datasets locally in browser RAM
- 📝 **[Markdown Editor & PDF Export](https://bizaipro.com/tools/markdown-editor)** — Preview and export agent docs cleanly
- 📊 **[GA4 UTM Builder](https://bizaipro.com/tools/utm-builder)** — Standardize campaign tracking URLs

---

## Contributing (`good first issue` Welcome!)

Pull requests for new token-saving skills, AST language parsers, or agent presets are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md).

If this toolkit saved you tokens or prevented a rate-limit mid-task, **drop a Star ⭐** so other builders can find it!

---

## Author

Built by **[Alton Sajib Halder](https://bizaipro.com/authors/alton-sajib-halder)** — Founder of **[BizAIPro](https://bizaipro.com/)**.
