---
name: java-python-services
description: >-
  Use for Java/JVM or Python backend development, build repair, and service integration.
---

# Java and Python Services

1. Detect Maven/Gradle and the configured Java toolchain, or Python version and dependency manager. Use the wrapper/lockfile where present.
2. Respect module boundaries; isolate transport, domain logic and persistence when the project warrants it. Avoid adding frameworks to small utilities.
3. Validate input, enforce authorization, use parameterized database operations and handle errors with safe messages.
4. Manage resources with try-with-resources in Java or context managers in Python. Use explicit timeouts, bounded retries and cancellation for external operations.
5. Use structured logging with redacted sensitive fields. Avoid swallowing exceptions or returning fake success.
6. Add unit and integration tests using existing JUnit/Pytest patterns. Build from a clean environment with pinned dependencies.

## Verification
Run the relevant native build and test commands, inspect runtime configuration and verify service health with representative requests.
