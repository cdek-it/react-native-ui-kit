# Source-wide diagnosis and fixes

Require explicit scope for broad edits. State directory, approximate file count,
exclusions and verification before editing. Preserve user changes.

1. Review production code with the checklist and production cards.
2. Review tests with test cards. Use `ui-kit-testing` for test edits.
3. Prioritize debt by observed pain and spread.
4. Map public API, component dependencies, theme ownership and testability.

Apply Safe (local, reversible) and Extended-safe (coordinated, verifiable,
contract-preserving) fixes in small batches. Verify each batch per `AGENTS.md`.
Leave ambiguous intent, redesigns, missing protection or unauthorized changes
for user direction as Residual. Stop a remedy after three failed attempts or
three non-critical rounds without progress. Report files, checks, fixes,
abandoned attempts and remaining issues.
