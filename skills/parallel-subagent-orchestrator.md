# Skill: Parallel Subagent & Workflow Orchestrator

Scale multi-file refactoring, security audits, and content pipelines using fan-out / fan-in agent orchestration.

## Pattern
1. **Phase 1 (Discover):** Main agent runs `repo-map` and splits work into independent slices (by module, route, or file).
2. **Phase 2 (Fan-Out):** Launch parallel subagents (using lightweight fast models like `flash` / `haiku` for read-only or bounded tasks; reserve `pro` / `opus` for complex architecture).
3. **Phase 3 (Aggregate & Verify):** Main agent integrates results, runs typecheck/tests once, and reports verified output.

## Guardrails
- Never poll subagents in a loop; wait for reactive wakeup notifications.
- Pass exact file paths, constraints, and output schemas in each subagent prompt.
