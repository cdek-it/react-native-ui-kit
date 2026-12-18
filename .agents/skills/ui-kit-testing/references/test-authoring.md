# Test authoring

## Cases and placement

Use `src/components/<Component>/__tests__/`. Keep still-supported legacy
coverage. Remove obsolete cases for intentionally removed behavior.

- `<Component>.test.tsx` for behavior, `<Component>.accessibility.test.tsx` for
  distinct accessibility contracts. Repeat interactions only to prove different
  outcomes.
- Split `.timers.test.tsx` or `.animation.test.tsx` when setup differs.
- Keep render helpers local until shared. Include only required providers.
  Default callbacks to `jest.fn()` in the helper. Name mocks in tests that
  assert them.

## Observable behavior

- Name `describe` after the public component or hook. Write Russian test names
  as behavior plus condition. Give `test.each` cases a readable `name` and
  include `$name` in the title.
- Prefer role or accessible name, then visible text or label. Reserve `testID`
  for layout, animation infrastructure or elements without practical user-facing
  selectors.
- Use `userEvent` for modeled actions and `fireEvent` for native events like
  `layout`. Assert rendered data, presence, callbacks, refs, hook results or
  accessibility. For controlled props verify the callback and unchanged UI, then
  `rerender` with the new prop and verify the transition.
- Replace invalidated visual snapshots with behavioral assertions. Only add
  snapshots on explicit request when clearer assertions are impractical. Avoid
  static style, dimension, color and token assertions. For animated progress use
  [async lifecycle](timers-and-async.md).
