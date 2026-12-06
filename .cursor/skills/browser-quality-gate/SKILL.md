---
name: browser-quality-gate
description: >-
  Use when checking rendered web pages, interaction flows, responsive layouts, accessibility and deployment smoke tests.
---

# Browser Quality Gate

1. Start or locate the correct app server; check its address and readiness.
2. Open pages in a real browser using Playwright or an available browser tool. Capture console errors, failed requests and screenshots for material visual defects.
3. Exercise critical user flows with realistic input, empty states, errors, keyboard and touch-sized controls. Test direct navigation and reload.
4. Inspect mobile, tablet and desktop layouts; verify text contrast, focus visibility, semantic headings, image alternatives and reduced motion.
5. Check layout shifts, overflowing containers, unexpected horizontal scroll and long content. Measure performance rather than inventing Lighthouse scores.
6. Verify deployed public content separately from localhost.

A screenshot is evidence of appearance, not proof of working functionality. A successful build is not proof of a functioning website.
