# Token mapping

Trace Figma variable bindings through `design-tokens/input/tokens.json`
(designer export) to existing theme paths in `src/theme/tokens/**` (generated).
Resolved colors and pixels are for comparison only.

- Prefer explicit component bindings. Use semantic tokens for semantic intent or
  where no component binding exists.
- Check severity, size, state and theme on text, background, border, icon and
  shape.
- Report the affected property and missing match. Never hardcode the gap or
  silently substitute a nearby value.
