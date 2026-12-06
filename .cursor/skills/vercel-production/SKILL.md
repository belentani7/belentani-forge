---
name: vercel-production
description: >-
  Use when preparing or deploying a repository to Vercel, verifying domains, build output and environment configuration.
---

# Vercel Production Deployment

1. Identify the intended Vercel project, team, production branch, framework preset, root directory and domain. Do not create duplicates if a canonical project exists.
2. Verify local build, lockfile, Node/runtime version, output directory, rewrites and environment variable names. Never print actual values.
3. Confirm build-time and runtime environment separation; check public variables for accidental sensitive values.
4. Prefer a preview deployment for material changes. Use authorized Vercel CLI or connector and existing project linkage; verify identity and target before deployment.
5. Smoke-test preview routes, real content, assets, console errors and API behavior. Promote or deploy production only when authorized.
6. Read actual deployment result and verify the production URL, HTTP response, expected content and domain configuration.
7. On failure, inspect build logs and reproduce the smallest failing step. Preserve the last working deployment and document rollback path.

Do not claim a deploy is complete merely because the CLI command started.
