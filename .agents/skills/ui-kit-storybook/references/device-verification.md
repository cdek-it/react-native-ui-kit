# Device verification

Use available `agent-device` tools on running Storybook. Inspect the result
after each transition. Skip the visual matrix for metadata-only edits.

## Targeted

Check affected states, interactions and themes at the current system text size.
For new components or visual text changes report whether enlarged text was
checked and flag any remaining check. Keep focused checks of accessible names,
focus or announcements within the requested scope.

## Extended

For full visual or accessibility reviews, explicit scaling checks and fixes to
scaling or clipping, check light and dark themes at 100% and 200% system text
where supported. Preserve actual font-scaling props. Record effective scale or
native category and flag unconfirmed targets.

- Inputs — empty and populated, blurred and focused, floating-label transitions.
- Text — representative and long content at constrained widths.
- Check clipping, overlaps, readability, wrapping and ellipsis against supported
  behavior. For design comparisons use the exact frame at normal scale.

## Cleanup and evidence

Restore original system text size and theme. Remove temporary stories unless
requested as reusable examples. Report platform, app/build, story, states,
theme, scale and observations. Attach screenshots for failures when possible.
Mark unavailable checks explicitly. Report screen-reader results only when
separately exercised. Distinguish device evidence from Jest and source checks.
