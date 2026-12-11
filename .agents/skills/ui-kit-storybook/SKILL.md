---
name: ui-kit-storybook
description: >
  Maintain UI Kit Storybook stories, controls, grouping, and status tags, or run
  requested device checks.
---

# UI Kit Storybook

Inspect the component's public types and nearby stories. Ordinary Storybook work
does not require Figma access.

## Scenarios And Controls

For controls replacing public prop types, composed nodes, or custom controlled
handlers, read [controls-and-render.md](references/controls-and-render.md).

- Default to one interactive story per public component unless the user asks for
  additional stories. Expose variants, states, and optional content through
  controls rather than separate named stories.
- Keep props valid for discriminated unions throughout control changes,
  including dependent required props.
- For nodes, callbacks, and styles, use typed story-only controls and adapt them
  in `render`. Keep these controls out of the public component API.
- Model controlled interactions in consumer state or args, preserving callback
  logging and useful actions such as restarting a timer.
- Show dependent controls conditionally, following existing `argTypes.if` usage.
  Group nested options with short prefixes such as `badge.text`; do not assume
  web-only control grouping works in on-device Storybook.
- Exclude non-editable or internally composed props through
  `parameters.controls.exclude`; `control: false` renders as `Invalid type` in
  this project's on-device controls.
- Follow `AGENTS.md` for JSX and story extensions. Keep wrappers needed to
  demonstrate real usage, without unrelated interactions.

## Overview Stories

Use the Button and ToggleSwitch overviews as on-device references. Keep the
story and its overview together under the component's `stories/` directory.

### Design Coverage

- Review the design page's description, usage guidance, variants, states, and
  behavior blocks together with agreed designer feedback and the current
  implementation. Inspect the exact nodes when needed with `ui-kit-figma`.
- Before shortening, map each supported variant, relevant state, and behavior to
  an example or a note in the story. Preserve the trigger, what the user sees,
  the outcome, and the reason when it changes the design decision. Keep
  implementation limits that affect the design, such as text wrapping or
  supported gestures.
- Give lifecycle and dependent states their own example or a note next to the
  preview. For async settings, show the value during the wait, how duplicate
  requests are prevented, and how the previous value and error explanation
  appear together after rejection. For dependent settings, say what happens to
  their values while the controls are unavailable. Identify behavior owned by
  the screen in the scenario.
- Recheck coverage against the design source after editing. A state gallery or
  error-copy comparison covers its own topic. Check the interaction rules
  separately. Record unconfirmed design or behavior in the existing designer
  questions and use confirmed details in the story.

### Layout And Examples

- Export a named `Overview`. Reuse `overviewParameters` and `overviewStyles`
  from `.storybook/overviewPreset.ts` for the fullscreen layout, theme control,
  and scroll/column insets. Use a vertical `ScrollView` and keep any required
  edge-to-edge preview outside the centered column.
- Start with a short description of the component's purpose. During the current
  overview series, focus on supported variants, states, and implementation
  details that affect the design. Keep the standalone «Как использовать» section
  and copywriting for a later pass.
- Use `Title` with `level='h4'` for example headings and give headings
  accessibility semantics.
- Use real examples and public component props. Place brief gray notes about
  behavior next to the relevant example. Link to the related component's story
  when people need to try its variants or controls.
- Use `OverviewComparison` from `.storybook/OverviewComparison.tsx` for paired
  examples. Start with one short bold rule, add an explanation when it clarifies
  the decision, then show the paired examples and their captions. Keep «Можно»
  and «Не стоит» as defaults or use short captions that explain each example.
  Use the stacked layout for examples that need the full column width.
- Use `space[800]` between sections, `space[500]` between rules or examples,
  `space[200]` between text and preview, and `space[100]` between a heading and
  its description unless the example requires a different arrangement.

## Status And Cleanup

- Remove obsolete duplicate stories and temporary QA matrices unless their
  retention was requested.
- Automatically include `deprecated` in story metadata when the component is
  explicitly deprecated in its public API (`@deprecated`) or consumer docs.
- For status-tag changes, inspect `.storybook/StorybookTags.tsx` and existing
  metadata. Preserve confirmed tags. When creating story metadata without a
  confirmed status, include `tags: []` as a place for the decision and remind
  the developer in the task result to choose the status tag. Do not invent a
  placeholder tag or infer design, release, or migration status from code,
  neighbouring stories, or absence of usages.
- Do not duplicate component Markdown or public API JSDoc in story `notes`. Keep
  notes specific to operating the demo.

## Verification

After adding, moving, or removing story files, run `yarn storybook-generate` and
check registration for duplicates. Run the applicable checks from `AGENTS.md`;
use `yarn tsc --noEmit` to check stories because `yarn build` excludes them.

Smoke-test changed controls and interactions in the running Storybook when
available. For requested device checks or visual changes, read
[device-verification.md](references/device-verification.md) and choose its
targeted or extended scope. Report unverified rendering separately from source
and type checks.
