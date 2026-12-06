---
name: systematic-debugger
description: Use when diagnosing bugs, test failures, build errors, race conditions, or unexpected runtime behavior. Enforces root-cause verification before applying any code fix.
version: 1.0.0
metadata:
  hermes:
    tags: [debugging, testing, engineering]
    category: development
---

# Systematic Root-Cause Debugger

## Core Rule
Never apply speculative patches or shotgun edits. Do not modify application code until the exact failure mechanism is reproduced and isolated.

## Procedure

### Phase 1: Reproduction & Evidence Capture
1. Run the failing command, test suite, or endpoint with verbose logging enabled.
2. Capture the exact stack trace, exit code, input payload, and environment state.
3. Identify the exact boundary where actual behavior diverges from expected behavior.

### Phase 2: Hypothesis Isolation
1. Formulate a single falsifiable hypothesis explaining *why* the divergence occurs.
2. Trace data flow backward from the crash site to the origin of the invalid state (input parsing, async timing, state mutation, or schema mismatch).
3. Check recent commits or dependency changes touching the affected module.

### Phase 3: Minimal Verification
1. Write a minimal failing test case or reproduction script that triggers the bug deterministically.
2. Confirm the test fails for the exact reason predicted in Phase 2.

### Phase 4: Fix & Regression Lock
1. Apply the smallest possible change that resolves the root cause without altering unrelated interfaces.
2. Re-run the reproduction test to verify it passes.
3. Run the full surrounding test suite to ensure zero regressions.

## Pitfalls
- **Symptom masking:** Adding `try/catch` blocks or optional chaining (`?.`) to silence null errors without finding why the value became null.
- **Multi-variable changes:** Changing configuration, dependencies, and logic in the same step.

## Verification
- Reproduction test passes consistently.
- Full test suite and linter exit with status `0`.

