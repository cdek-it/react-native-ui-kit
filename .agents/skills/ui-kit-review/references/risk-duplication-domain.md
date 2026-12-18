# Duplication and ownership

Search the actual rule and consumers. Check for conflicting public behavior,
controlled state, accessibility, validation or token mapping across code, tests,
stories and docs.

Look for constants forced to change together, generic helpers making component
decisions, imports into sibling internals, unrelated UI behavior in shared
services and types erasing meaningful states.

Name the component, hook, theme or public boundary that owns the rule. Allow
repeated syntax, independent decisions and local setup where sharing would add
coupling.
