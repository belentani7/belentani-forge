---
name: frontend-architect
description: Use when building web interfaces, landing pages, dashboards, or interactive components that require distinct visual direction, refined typography, and production-grade CSS/React implementation.
---

# Frontend Architect & Visual Systems

## Purpose
Eliminate generic template layouts by enforcing an intentional aesthetic system, fluid typography, and purposeful motion before writing component markup.

## Execution Protocol

### 1. Aesthetic Commitment (Pre-Code)
Before generating JSX/HTML, define these four variables internally:
- **Visual Direction:** Choose one coherent extreme (e.g., high-contrast editorial, dark glassmorphism, brutalist grid, tactile minimal) and maintain it across every component.
- **Color Architecture:** Establish a primary surface token, a secondary elevated surface token, high-contrast text tokens, and a single sharp accent color using CSS custom properties (`oklch` or `hsl`). Never use pure `#000000` or `#ffffff` without subtle chromatic tinting unless explicitly requested.
- **Typography Pairing:** Pair one expressive display font with one highly legible geometric or neo-grotesque body font. Use `clamp()` for fluid headings. Avoid default fallbacks (`Arial`, `Inter`, `Roboto`) unless mandated by an existing design system.
- **Spatial Rhythm:** Break monotonous card grids using asymmetric proportions, intentional negative space, and clear typographic hierarchy instead of decorative boxes around every element.

### 2. Implementation Rules
- **CSS First:** Use modern CSS (`grid`, `subgrid`, `:has()`, CSS variables, hardware-accelerated `transform` and `opacity` transitions) before reaching for heavy animation libraries.
- **Component Isolation:** Keep visual tokens in a root theme file and keep UI primitives stateless and composable.
- **Accessibility & States:** Every interactive control must define explicit `:hover`, `:focus-visible`, `:disabled`, and loading/empty states.

## Verification Checklist
- [ ] All colors reference semantic CSS variables.
- [ ] Zero layout shift (CLS) on media or font load.
- [ ] Responsive behavior verified at `375px`, `768px`, and `1440px` viewports.

