# Test quality

**Focused recheck** — stay within the named component or current diff. Compare
cases with agreed behavior, check duplicated scenarios and whether assertions
catch the regression, then run focused Jest per `AGENTS.md`. Use only relevant
test cards.

**Explicit suite or directory audit** — map ownership, helpers, Jest setup,
snapshots and unit/integration boundaries. Sample high-change, shared,
controlled, animated and public API paths. Apply all three test cards. Report
the suite map, sample and prioritized improvements. Require history or timings
for flakiness or performance claims.

Use `ui-kit-testing` when writing or refactoring tests.
