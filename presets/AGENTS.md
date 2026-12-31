# Drop-In Agent Rules Preset (CLAUDE.md / GEMINI.md / AGENTS.md / .cursorrules)

Copy this into your project root as `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, or `.cursorrules` to cut agent token usage by 60%+ immediately:

```markdown
## Token & Context Efficiency Rules
1. Always locate symbols with `rg -n` / `grep` before reading files.
2. Read only targeted line ranges (`StartLine`–`EndLine`, <= 150 lines). Never read whole large files.
3. Never re-read lines already in context unless modified.
4. Batch all independent searches, reads, and edits in parallel tool calls.
5. Delegate broad multi-file exploration to read-only subagents and return concise summaries.
6. Run `node scripts/repo-map.mjs .` before exploring unfamiliar directories.
```
