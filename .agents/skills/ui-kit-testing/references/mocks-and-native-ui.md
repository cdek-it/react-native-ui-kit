# Mocks and native UI

- Keep the subject and children that supply the tested behavior real. A stub for
  an unrelated child must preserve props, children and interactions used by its
  parent.
- Exercise external UI through visible output, accessibility, public props,
  events or `testID`. Avoid mocks that expose library internals.
- Mock native or animated infrastructure only when unreliable in Jest. Prefer
  the project's Reanimated mock and [animation checks](timers-and-async.md).
- Filter only identified third-party or environment noise with a narrow matcher.
  Never hide application errors, project warnings, timer leaks or unexplained
  `act(...)` warnings.
