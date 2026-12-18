# Complexity

Trace a real caller and test. Can the behavior be verified locally?

- Check interleaved responsibilities, hidden state transitions, deep branches,
  coupled parameters, magic values masking invariants and setup leaking into
  props.
- Look for wrappers that only rename APIs, unused options, unreachable
  compatibility paths and abstractions costlier than bounded duplication.

Show the concrete cost of understanding or changing behavior. Exempt cohesive
functions, declarative JSX, explicit UI states and necessary adapters.
