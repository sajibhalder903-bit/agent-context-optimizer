# Skill: Zero-Bloat Code & Security Reviewer

High-signal PR review focusing only on bugs, security, and maintainability—zero nitpicking.

## Checklist
1. **Correctness & Edge Cases:** Null/undefined guards, async error handling, race conditions, and boundary checks.
2. **Security:** Input validation, parameterized DB queries, SSRF/XSS/CSRF protection, no hardcoded secrets or leaked PII in logs/analytics.
3. **Performance & Token/Compute Efficiency:** N+1 queries, unnecessary client bundles, unindexed DB lookups, duplicated logic.
4. **Output Format:** List only concrete issues with `file:line`, severity (`Critical` / `High` / `Medium`), and exact fix.
