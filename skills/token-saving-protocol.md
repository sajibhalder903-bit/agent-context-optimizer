# Skill: Token-Saving Coding Agent Protocol

Reduce AI coding agent token usage by **60–85%** without sacrificing accuracy.

## Mandatory Rules
1. **Locate Before Reading:** Never read whole files blindly. Search with `rg -n` / `grep` for exact symbols and line numbers first.
2. **Line-Range Reads Only:** Read only the target function or block (`StartLine`–`EndLine`, under 150 lines). Only read a whole file if it is under 200 lines.
3. **Never Re-Read Unchanged Lines:** Trust what is already in your context window unless the file was edited.
4. **Batch Parallel Tool Calls:** Issue all independent searches, reads, and edits in a single turn to avoid re-sending conversation history repeatedly.
5. **Use `repo-map.mjs` First:** Run `node scripts/repo-map.mjs .` once at session start to map exports and routes in ~1,500 tokens instead of exploring 30 files.
6. **Compress Verbose Tool Output:** Pipe long logs through `Select-Object -First 40` / `head -n 40` or redirect to a scratch file.
