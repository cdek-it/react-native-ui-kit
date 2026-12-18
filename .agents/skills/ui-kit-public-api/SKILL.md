---
name: ui-kit-public-api
description:
  Define, change or explicitly review a component contract or migration. General
  diffs use ui-kit-review.
---

# UI Kit Public API

Trace the affected props, implementation and barrels to `package.json` exports.
Check `src/index.ts` (`.`) and, where relevant, `src/legacy.ts` (`./legacy`).
Use the package name to identify the kit across worktrees. Internal exports
alone do not establish consumer access.

- For each change, identify current → agreed contract, affected callers and
  verification. Reuse settled decisions. Ask only if a remaining choice changes
  the contract.
- Use the relevant [contract checks](references/contract-checklist.md) for
  migration, state, events, refs or accessibility.
- **Review** is read-only. Report evidence, impact, remedy and gaps. Skip
  generation, formatting and `yarn build`, which replaces `dist/`.
- **Implementation** follows the closest component pattern. Update affected
  callers, tests, stories, component or family docs and public JSDoc. Verify the
  changed contract per `AGENTS.md` and identify unverified consumers.
