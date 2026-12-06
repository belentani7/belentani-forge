---
name: tdd-workflow
description: Use when implementing new features, business logic, API endpoints, or refactoring modules using strict Red-Green-Refactor test-driven development.
---

# Test-Driven Development Workflow

## Execution Cycle

### Step 1: RED (Write Failing Specification)
- Translate the requirement into concrete behavioral assertions covering:
  1. Happy path (expected valid inputs and outputs).
  2. Edge cases (empty inputs, boundary values, duplicate calls).
  3. Error paths (invalid types, unauthorized access, network/DB failures).
- Write the test file first using the repository's native test runner (`vitest`, `jest`, `pytest`, or `node:test`).
- Execute the test runner and confirm the new tests fail because the implementation does not exist yet.

### Step 2: GREEN (Minimal Implementation)
- Write only the minimal production code required to make the failing tests pass.
- Do not add speculative abstractions, unused parameters, or premature optimizations during this phase.
- Execute the test runner and confirm 100% of new and existing tests pass.

### Step 3: REFACTOR (Structural Cleanup)
- Eliminate duplication, extract cohesive helper functions, and improve naming clarity.
- Enforce strict typing and remove dead code.
- Re-run the test suite after every structural change to guarantee behavior remains unchanged.

## Anti-Patterns
- Testing private internal methods instead of public contracts and observable outputs.
- Mocking everything so heavily that tests pass even when integration contracts are broken.

