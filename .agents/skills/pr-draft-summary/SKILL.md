---
name: pr-draft-summary
description: Prepare an evidence-backed PR title and body after substantive work is finished and the relevant verification results are known.
---

Use this skill when a moderate-or-larger change is ready for PR handoff.

1. Read the governing GitHub Issue and `AGENTS.md`.
2. Collect the current branch, working-tree status, changed files, diff statistics, and recent commits.
3. Use only observed validation evidence; never invent passed tests, CI status, or review results.
4. Draft a concise PR title consistent with Conventional Commit intent.
5. Draft the PR body using the repository-required sections:
   - Summary
   - Changed files
   - Validation
   - Risks / limitations
   - closing reference such as `Closes #N`
6. Call out any unverified behavior, skipped checks, known follow-up, or compatibility risk.
7. If required validation is failing or a material blocker remains, mark the handoff as not ready instead of presenting it as complete.
8. Do not merge, enable auto-merge, create releases, or tag versions.

The output should be ready to paste into a Pull Request without additional marketing language or unsupported claims.
