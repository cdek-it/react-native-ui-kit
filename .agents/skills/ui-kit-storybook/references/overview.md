# Overview stories

Use Button and ToggleSwitch as references. Keep the overview alongside the story
in the component's `stories/` directory.

## Design coverage

- Compare supported variants, states and interactions with the implementation,
  agreed feedback and available design guidance. Use `ui-kit-figma` when exact
  nodes are needed. Map each item to an example or nearby note before shortening
  and recheck after edits. A state gallery alone misses interaction rules.
- Capture trigger, visible feedback, outcome and any rationale affecting the
  design. Include wrapping or gesture limits and distinguish screen-owned logic.
  Keep unconfirmed details in existing designer questions.
- For async settings show pending value, duplicate prevention, rollback and
  error together on rejection. For dependent settings explain what happens to
  values while controls are unavailable.

## Layout

- Export `Overview` with `overviewParameters` and reuse `overviewStyles` from
  `.storybook/overviewPreset.ts` for theme, fullscreen, insets and spacing. Use
  a vertical `ScrollView`. Keep edge-to-edge examples outside the centered
  column. For forms check `overviewFormScrollProps`.
- Start with purpose, then supported states and design-relevant constraints.
  Leave standalone «Как использовать» and copywriting for a separate pass. Use
  `Title` with `level='h4'` and heading semantics.
- Show real public props, brief gray notes next to previews and links to related
  stories for interactive controls.
- For pairs use `.storybook/OverviewComparison.tsx` with a short bold rule,
  optional rationale and captions («Можно» / «Не стоит» or specific labels).
  Stack full-width examples.
