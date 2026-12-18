---
name: ui-kit-storybook
description:
  Maintain UI Kit stories, controls, overviews and status tags or verify
  rendered states on a device.
---

# UI Kit Storybook

Check public types and neighboring stories. Ordinary story edits need no Figma
access. Keep JSX extensions consistent with `AGENTS.md`.

## Choose the task

- **Playground** — default to one interactive story per public component. Expose
  variants and optional content through controls. Keep every combination valid
  for discriminated unions. For typed adapters, custom handlers or controlled
  state use [controls and render](references/controls-and-render.md).
- **Overview** — for a requested overview or changes to one, use
  [overview examples and layout](references/overview.md).
- **Controls** — use `parameters.controls.exclude` for non-editable props. On
  device, `control: false` displays `Invalid type`. Show dependent fields via
  `argTypes.if` and preserve `theme` when limiting `controls.include`.
- **Metadata** — check `.storybook/StorybookTags.tsx` and preserve confirmed
  story tags. Add `deprecated` for explicit public deprecation in JSDoc or
  consumer docs. For new metadata with unknown status set `tags: []` and flag
  the pending choice. Never infer status from neighboring components or usage
  counts.

Keep `notes` specific to operating the demo. Remove obsolete duplicates and
temporary QA matrices in scope unless requested.

## Verify

- After adding, moving or removing story files, run `yarn storybook-generate`.
  Check registration for duplicates and inspect formatting changes across
  `.storybook/`. Use `yarn tsc --noEmit` for story types. `yarn build` excludes
  them.
- Smoke-test changed controls and interactions in running Storybook when
  available. For visual changes or requested device checks follow
  [device verification](references/device-verification.md). Report unverified
  rendering separately from source checks.
