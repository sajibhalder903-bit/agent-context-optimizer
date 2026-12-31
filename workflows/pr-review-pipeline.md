# Multi-Agent PR Review & SEO Pipeline

```mermaid
flowchart LR
    A["Git Diff / Changed Files"] --> B["Parallel Subagents"]
    B --> C["Security & Correctness Review"]
    B --> D["Token & Performance Audit"]
    B --> E["Technical SEO & Metadata Check"]
    C --> F["Coordinator: Aggregate Fixes & Run Build"]
    D --> F
    E --> F
```

1. Extract only changed files (`git diff --name-only origin/main...HEAD`).
2. Run 3 parallel focused reviews (`Security`, `Performance`, `SEO/Metadata`).
3. Apply all fixes in one batched turn and verify with `tsc --noEmit && npm run build`.
