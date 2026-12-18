# Test duplication and mocks

- Compare inputs, assertions and risks across test levels. Check for redundant
  snapshot/assertion pairs or repeated setup despite a matching helper. Preserve
  local setup for clarity and cases protecting distinct failure modes.
- Check mock-to-mock assertions, mocks recreating production logic, stubbed UI
  Kit children removing the tested behavior, impossible native or animated
  states and production exports used solely for tests.

Identify the smallest setup exercising the real boundary. Mock count alone does
not establish a problem.
