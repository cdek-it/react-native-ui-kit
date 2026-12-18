# Test clarity and brittleness

Check whether names describe behavior and condition, shared setup hides the
action or outcome, or one test mixes unrelated assertions.

Show how the test can pass despite a regression or break on a safe refactor.
Look for private state, internal call order, incidental style shapes, animation
objects and snapshots masking missing interaction or accessibility checks. Exact
callback and payload checks are valid for public contracts.
