# Coverage and test level

Identify the regression and cheapest test boundary that would catch it.

- Check controlled transitions, errors, accessibility, cleanup, refs and
  changing legacy behavior. Confirm assertions prove the public outcome.
- Look for broad integration setup replaceable by a component test, isolated
  tests missing native integration and unrelated infrastructure forced into
  every test. Require measured evidence for slow or flaky feedback.

Skip coverage demands for docs, formatting, generated code, story-only changes
and wiring already protected at a containing boundary.
