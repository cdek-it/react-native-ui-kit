---
name: ui-kit-figma
description:
  Inspect Figma nodes, sync mobile components and token bindings, or resolve
  design links. Figma stays read-only.
---

# UI Kit Figma

Use the supplied file or branch and node, even if the current selection differs.
Never substitute a page or section for a component or variant link. Before
design-context calls, follow the Figma design-to-code skill.

- **Inspection** — return the actual image for screenshot requests. Separate
  visible details, metadata and inferred behavior. State missing evidence.
- **Links only** — use exact component or variant links directly. Resolve
  missing nodes via metadata, then design context only if necessary. For bulk
  edits inventory component docs first. Verify formatting and links, reporting
  updated and unresolved matches separately before any requested commit.

Stop there for those requests. Only synchronization needs the steps below.

## Component sync

1. Compare public types, barrels, source, tests and stories with design context
   for the exact frame. For sparse page or section results, locate the inner
   frame via metadata and fetch its context.
2. Read frame variable definitions and
   [token mapping](references/token-mapping.md). Reuse existing tokens. Follow
   `AGENTS.md` for approval before token edits or generation.
3. Apply the mobile rules below. Preserve the public contract unless a change is
   agreed. Update the component doc link when the frame is confirmed.
4. Check affected behavior and story states. Compare rendered results with the
   frame for visual alignment. Static style assertions cannot verify the match.

## Mobile states

Shared web designs use hover and keyboard focus. For touch controls show
temporary `pressed` feedback independently of selection. Reuse matching hover
tokens, skipping separate hover and keyboard-focus styles and stories. Preserve
consumer handlers, native input focus, editing, screen-reader focus and
semantics. Keep error indicators visible as specified, including those using
focus-ring tokens.
