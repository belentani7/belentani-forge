---
name: typescript-next-react
description: >-
  Use for React, Next.js and TypeScript applications, performance work or production refactoring.
---

# TypeScript / React / Next.js

- Detect the actual installed framework version and router before changing architecture. Follow existing project conventions and lockfiles.
- Keep server-only code and credentials on server boundaries. Use client components only when interaction requires them.
- Model domain contracts with precise types and runtime validation at trust boundaries. Avoid any and blanket suppressions unless documented with a concrete reason.
- Keep state local where possible. Derive values rather than duplicating state; avoid unnecessary effects and unstable dependencies.
- Fetch independent resources concurrently, prevent request waterfalls, paginate large collections and avoid shipping large dependencies to the browser.
- Provide loading, empty, error and authorization states; handle stale requests and cancellation.
- Optimize images and fonts with measured bundle and runtime improvements. Use Tailwind consistently if already adopted; avoid mixing competing design systems.

## Verification
Run project-native lint, typecheck, unit tests and production build. Smoke-test SSR/hydration, direct routes, API errors and mobile layout.
