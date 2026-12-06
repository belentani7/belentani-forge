---
name: ci-release-governance
description: >-
  Use when standardizing repository README, CI, releases, GitHub Pages and maintainable delivery practices.
---

# CI and Release Governance

- Provide a concise README: purpose, working demo if verified, actual features, prerequisites, install, run, test, build, deployment, environment variable names, architecture, accessibility and troubleshooting.
- Keep package lockfiles and reproducible scripts. Make CI use the repository's actual toolchain, run essential checks, and fail on errors.
- Use minimal workflow permissions, pinned trusted action revisions when practical, and no secret-bearing logs. Do not execute untrusted PR code with privileged credentials.
- Configure GitHub Pages only for the intended build artifact and base path; verify deployment status and actual public content.
- Preserve existing license and notices. If the owner requests use without copying or redistribution, explain that this is a custom restrictive license, not an OSI open-source license. Do not relicense third-party work or invent ownership.
- Prefer focused commits with clear intent. Do not rewrite user history or publish private repositories.

Verify the release against the actual commit and deployment URL. State what was tested and what remains unverified.
