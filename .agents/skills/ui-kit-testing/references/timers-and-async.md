# Timers and async lifecycle

- Prefer `findBy*` or `waitFor` for observable updates. Use fake timers when
  controlling time matters. Advance expected work only, settle manual promises
  and restore real timers.
- For leaks or post-test updates, check delayed state changes, intervals and
  animation cleanup. Unmount before asserting cleanup. Fix production-owned
  cleanup at its source when authorized.
- For Reanimated progress wait for the public value with `toHaveAnimatedStyle`.
  Avoid private animation objects. Trace timer and `act(...)` warnings before
  considering [noise filtering](mocks-and-native-ui.md).
