---
name: ui-kit-testing
description:
  Write or refactor focused UI Kit Jest/RNTL tests or check public TypeScript
  declarations.
---

# UI Kit Testing

## Runtime behavior

Run existing focused tests first when extending a component. Derive cases from
agreed behavior and consumer docs. If cases are unspecified, state the cases and
assumptions, then proceed. Check nearby tests and Jest setup.

- [Test authoring](references/test-authoring.md) for placement, interactions,
  selectors and assertions.
- [Mocks](references/mocks-and-native-ui.md) only for mocks or console noise.
- [Async lifecycle](references/timers-and-async.md) for timers, debounce,
  animations, delayed updates or manual promises.

Run focused Jest per `AGENTS.md`. Remove redundant waits, mocks and setup.

## Public types

Use `yarn build` for declarations and token access. It excludes `__tests__`.
Jest does not typecheck. Use `@ts-expect-error` only with a dedicated CI type
test. To check stories or test-file types use `yarn tsc --noEmit`.
