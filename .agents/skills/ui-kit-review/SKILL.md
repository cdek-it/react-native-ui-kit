---
name: ui-kit-review
description:
  Review UI Kit diffs or local changes, audit architecture, tests, debt, health
  or agent instructions, or give a codebase tour.
---

# UI Kit review

Read-only unless fixes are requested. Default to handwritten `src/**/*.ts` and
`src/**/*.tsx`. Include config, tooling, docs or native files only when named.
Respect `AGENTS.md` exclusions. Use one route and only its relevant references.

- PR, MR, changed files or local edits including tests →
  [diff](references/mode-diff-review.md)
- Module boundaries, dependencies or onboarding →
  [architecture](references/mode-architecture-audit.md)
- Existing suite or focused test recheck →
  [tests](references/mode-test-audit.md)
- Refactoring priorities → [debt](references/mode-tech-debt.md)
- Overall read-only assessment → [health](references/mode-health.md)
- Explicit source-wide diagnosis **and fixes** →
  [sweep](references/mode-sweep.md)
- Project instructions, skills or routing →
  [agent instructions](references/mode-agent-instructions-audit.md)

For findings use the
[evidence and severity rules](references/finding-contract.md). State scope,
sampling, checks and remaining gaps. For source reviews only, use the
[checklist and risk card index](references/review-checklist.md) and
[project rules](references/ui-kit-project-rules.md). Load cards as directed by
the selected mode. Skip diagnostic material for onboarding.
