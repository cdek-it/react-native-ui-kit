# Source review

Check only affected contracts and consumers. Inspect public exports, valid
TypeScript states and inference, callbacks, refs, controlled transitions,
accessibility and cleanup. Trace import direction, ownership and test coverage.
Flag concrete risks from `any`, speculative abstractions or coupling. Assess
snapshots through test intent without reviewing generated files.

## Risk cards

Use the subset selected by the mode. Production cards cover
[dependencies and propagation](risk-propagation-dependency.md),
[complexity](risk-cognitive-complexity.md) and
[duplication and ownership](risk-duplication-domain.md).

Test cards cover [coverage and level](risk-test-coverage-architecture.md),
[duplication and mocks](risk-test-duplication-mocks.md) and
[clarity and brittleness](risk-test-obscurity-brittleness.md).
