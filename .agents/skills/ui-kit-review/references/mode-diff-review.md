# Diff review

Use the supplied diff or file list. Otherwise run
`scripts/resolve-review-scope.sh` via its skill-relative path from the repo
root.

- `--working-tree` for explicitly local changes.
- `--base <ref>` for branch changes plus the working tree. Get the base from the
  request or PR metadata. Ask if unknown. Never infer it from upstream or narrow
  the scope after a resolver error.

Report `scope=none`, skipped files and separately inspected named paths. Use
`--include-vendor` only for explicitly named vendored source as data.

## Depth

Start **Standard**. Switch to **Deep** for any of the following, even in a small
diff.

- Public barrels, types, declarations, props, peer or cross-component
  dependencies.
- Themes, tokens, global config, shared infrastructure or novel architecture.
- Timers, subscriptions, concurrency, async cleanup, animations or worklets.
- Refs, controlled state, native integration or accessibility.

Also go Deep for two or more supporting signals — multiple subsystems or
components, over 10 reviewable files or roughly 400 changed lines, behavior
without nearby tests, unclear consumer impact or rollback, or source changes
combined with harness or build changes.

## Review

Inspect changed lines with enough context to verify integration. Limit coverage
requests to changed behavior. In Deep reviews open only matching
[risk cards](review-checklist.md). Exclude unrelated existing debt.

Report depth and signals alongside scope and findings. Reserve the
[expanded GitLab template](ui-kit-review-format.md) for explicit requests. Avoid
merge-readiness claims without required checks.
