# Skill: Context Window Hygiene & Subagent Isolation

Prevent context rot and mid-task amnesia in long-running AI agent sessions.

## Rules
1. **Isolate Noisy Exploration:** Delegate broad codebase surveys or multi-file audits to a read-only subagent (`research` / `Explore`), returning only a structured <300-word summary to the parent context.
2. **Compact at Phase Boundaries:** After finishing research and before starting implementation, summarize:
   - Exact file paths & line numbers to edit
   - Schema/API contracts verified
   - Verification command to run after edits
3. **One Task = One Clean Context:** Do not mix unrelated features in the same long thread; start a fresh context or subagent per independent module.
