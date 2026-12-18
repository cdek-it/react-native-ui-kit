# Dependency direction and propagation

Trace import edges, public exports, declarations, consumers and tests.

- Check cycles, imports bypassing barrels, shared code depending on component
  internals, public types leaking implementation libraries, unused required
  methods and props exposing native, animation or theme setup.
- Identify consumers relying on undocumented event order or rendered shape, or
  forced to coordinate unrelated changes for one local decision.

Name the affected consumer and coupling. Account for intentional migrations,
composition roots, stable facades and edits within a single boundary.
