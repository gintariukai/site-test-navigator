---
name: implementation-strategy
description: Decide the compatibility boundary and minimal implementation approach before runtime, API, security-sensitive, or materially multi-file changes.
---

Use this skill before editing when a change can affect runtime behavior, public/API contracts, security boundaries, or multiple components.

1. Read the applicable GitHub Issue and repository `AGENTS.md`.
2. Inspect only the code, tests, configuration, and CI needed to understand the requested change.
3. Identify affected contracts and invariants, including `/api/stages`, webhook/security behavior, configuration, and release expectations when relevant.
4. Choose the smallest implementation approach that satisfies the acceptance criteria while preserving unrelated behavior.
5. State:
   - scope and non-goals;
   - compatibility boundary;
   - files/components likely to change;
   - validation required;
   - material risks or trade-offs.
6. If the task requires a product, architecture, destructive, credential, release, or merge decision that is not already authorized, stop and surface that decision instead of guessing.
7. Do not expand a narrow request into broad refactoring.

If the user requested planning only, stop after the strategy. If implementation is already authorized and no approval gate is hit, proceed with the approved task.
