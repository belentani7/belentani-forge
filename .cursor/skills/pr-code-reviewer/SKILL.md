---
name: pr-code-reviewer
description: Use when reviewing pull requests, git diffs, or staged changes to detect security flaws, breaking contract changes, performance bottlenecks, and missing edge cases.
---

# Pull Request & Diff Auditor

## Review Priorities (Ranked by Severity)

1. **[CRITICAL] Security & Data Integrity:**
   - Check for exposed secrets, tokens, or PII in code and logs.
   - Verify authentication and authorization checks on every modified or new route.
   - Check for injection vectors (SQL, command execution, XSS, path traversal).
2. **[HIGH] Breaking Changes & Migrations:**
   - Identify changes to public API schemas, function signatures, or environment variables.
   - Verify database migrations include safe rollback steps and avoid locking large tables.
3. **[MEDIUM] Logic, Concurrency & Performance:**
   - Look for unhandled promise rejections, race conditions, and N+1 database queries.
   - Verify resource cleanup (streams, file handles, event listeners, timers).
4. **[LOW] Maintainability & Clarity:**
   - Flag overly complex branching or unclear naming only where it obscures intent.

## Noise Suppression Rules
- Do NOT comment on formatting, indentation, semicolons, or import sorting already enforced by Prettier, ESLint, Biome, or Ruff.
- Group repetitive feedback into a single actionable comment with a concrete code suggestion.

## Output Format
For each finding, output:
- `SEVERITY` | `file_path:line_number`
- **Issue:** Concise explanation of the failure mode.
- **Fix:** Minimal code snippet resolving the issue.

