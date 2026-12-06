---
name: secret-hygiene
description: >-
  Use before Git commits, build publication, cloud deployment, credential handling, or repository sharing.
---

# Secret Hygiene

- Inspect staged files and intended public build artifacts for secret patterns without printing matched values. Check .env variants, private keys, tokens, service-account JSON, credentials in remote URLs and local configuration.
- Keep actual credentials in the configured secret manager or local environment. Commit only .env.example containing placeholders and descriptions.
- Treat NEXT_PUBLIC_, VITE_ and similar client prefixes as public. Do not embed server credentials in browser bundles, SVG, WebGL shaders or source maps.
- Ensure ignores cover local secrets, credential dumps and debug logs. Do not ignore legitimate source or lockfiles.
- If an exposed credential is found, stop publication of that material, identify affected scope with redacted evidence and request or use authorized rotation. Removing a file does not revoke a token or erase history.
- Never rewrite shared Git history or revoke credentials without explicit authorization.

## Verification
Secret checks pass for the staged diff and intended artifact; environment validation fails closed when required variables are absent.
