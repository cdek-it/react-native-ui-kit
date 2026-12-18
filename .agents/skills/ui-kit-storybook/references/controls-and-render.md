# Typed controls and render

## Adapters

- Keep the real `component` in typed CSF metadata. Extend public props locally
  with `StoryArgs`. Use `Omit` before replacing a type and reuse a matching
  family helper where available. Avoid `any` and double casts.
- Map serializable keys to nodes, functions or styles via `mapping` or a typed
  lookup. Consume demo fields in `render` before spreading public props.
- Build editable nodes from flat fields. Dotted names like `badge.text` are
  panel labels only.
- Distinguish hiding from restoring defaults. Check whether `undefined` restores
  built-in content and use the actual visibility API.

## Interaction

- Initialize `args`. Use `useArgs`/`updateArgs` for args-controlled values.
  Synchronize local consumer state with editable controls for the same value.
  Static comparisons need no state.
- Forward the original callback with its complete payload to retain Actions.
  Respect each component's ordering and keep useful actions like timer restart.
  Reuse labels and the global actions regex.
- Keep Actions separate from editable controls. Exclude unused and internally
  composed props.
