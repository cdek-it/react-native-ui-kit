# Findings

Order by severity. Each finding needs concrete in-scope evidence, the violated
contract or rule, a realistic consequence and a scoped remedy. Prefer public or
runtime contracts, invariants, requirements, regression tests, `AGENTS.md` and
established boundaries over general principles. Drop preference-only or
threshold-only concerns.

- **Critical** — credible runtime failure, broken public contract, data loss or
  unsafe build or execution.
- **Warning** — likely defect or maintenance cost worth fixing before merge.
- **Suggestion** — bounded benefit with low urgency.

Account for isolation, reversibility and explicit safeguards. If none qualify,
say so and identify remaining verification gaps.
