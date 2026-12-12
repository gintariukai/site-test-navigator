---
name: code-change-verification
description: Run the repository verification stack when changes affect runtime code, tests, frontend or supervisor behavior, or build/test configuration.
---

Use this skill after relevant implementation changes and before claiming the work is ready for review.

1. Inspect the current diff and classify the affected surfaces.
2. Run `git diff --check`.
3. For Java/Spring changes, run the Maven wrapper:
   - Windows: `.\\mvnw.cmd clean verify`
   - Unix-like: `./mvnw clean verify`
4. When frontend search logic is affected, run:
   `node --test src/test/js/search.test.cjs`
5. When `supervisor/` behavior, tests, TypeScript, or package metadata is affected, run from `supervisor/`:
   - `npm ci`
   - `npm run typecheck`
   - `npm test`
6. When runtime/API/packaging behavior is affected, reproduce the applicable packaged-artifact smoke checks from `.github/workflows/ci.yml`; do not invent a weaker substitute.
7. Report each command actually run, its result, and anything intentionally skipped with a reason.
8. Do not weaken, delete, skip, or rewrite tests merely to obtain a green result.
9. If a failure is caused by the current change and is in scope, fix it and rerun the relevant checks. If it is environmental or outside scope, report the blocker accurately.
10. A local pass does not replace GitHub Actions CI or PR Policy.

Do not claim verification that was not actually performed.
