# Project rules

Follow `AGENTS.md`. Verify historical guidance in `CONTRIBUTING.md` or
`MIGRATION.md` against current source, executable config, package exports and
declarations. Keep SuperApp-specific rules out of kit reviews.

- Preserve consumer callbacks when adding internal state or animations.
- Keep Unistyles behind the public boundary unless an API change is intended.
  Extract primitives before worklets (`unistyles/no-unistyles-in-worklet`).
  Check both themes for theme-dependent changes.
- Require credible performance cost before proposing memoization.
- Check runtime dependencies for bundle, native linking, platform and peer
  impacts. Moving peers to runtime can duplicate frameworks or break host
  resolution.

For disputed test policy see
[snapshots and static styles](../../ui-kit-testing/references/test-authoring.md)
or [animated behavior](../../ui-kit-testing/references/timers-and-async.md).
Existing snapshots alone are insufficient evidence.
