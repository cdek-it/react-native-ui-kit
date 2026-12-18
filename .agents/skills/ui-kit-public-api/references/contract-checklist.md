# Component contract checks

## Compatibility and migration

- Check names, types, defaults and valid combinations against actual callers.
  Neighbors illustrate patterns without defining this component's guarantees.
- Preserve compatibility unless removal was agreed. Specify retained props,
  exports and precedence. Preserve supported `false`, `0` and empty strings by
  testing definedness. Avoid speculative removal dates.
- Migrate only authorized repositories and paths. Keep story adapters outside
  the runtime API.

## State, events and refs

- Check value ownership, transitions and disabled/loading behavior. Preserve
  existing uncontrolled support. Controlled demos must update the prop.
- Distinguish domain callbacks from native events. Preserve supported native
  payloads and unrelated state fields. Component-owned props and accessibility
  state take precedence over conflicting overrides.
- Verify ref target, methods and supported object/callback bindings. Renaming a
  public prop to `ref` need not change a renderer's `inputRef` argument.

## Accessibility and composition

Check the accessible node, role, name, state, hint, grouping and decorative
children both standalone and inside an interactive parent where supported. Check
for duplicate announcements. Verify whether labels, captions, badges or icons
actually contribute to names or hints. Follow `AGENTS.md` for built-in strings,
overrides and advisory guidance.
