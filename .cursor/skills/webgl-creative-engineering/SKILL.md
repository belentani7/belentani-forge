---
name: webgl-creative-engineering
description: >-
  Use for immersive artist websites, shader-driven visuals, Three.js, WebGL2, SVG and interactive spatial experiences.
---

# WebGL Creative Engineering

- Define narrative, scene composition, interaction, camera and fallback before implementation. Prefer a coherent visual language to effects piled together.
- Separate UI from renderer; use requestAnimationFrame with elapsed time, pause offscreen and in hidden tabs, release GPU resources on unmount.
- Use instancing, spatial culling, pooled buffers, compressed textures when supported, bounded particle counts and dynamic resolution. Avoid per-frame allocations.
- Define adaptive quality tiers with a conservative baseline for integrated graphics. Feature-detect WebGL2, texture limits and extensions; provide a useful HTML/CSS fallback.
- Use explicit linear/sRGB color management and carefully budget bloom, shadows, postprocessing, texture memory and draw calls.
- Prefer deterministic procedural generation with seeded randomness when reproducibility matters.
- Coordinate GSAP timelines with scene state, honor prefers-reduced-motion, provide pause controls and avoid scroll hijacking.
- Provide accessible DOM equivalents for core navigation and essential text. Never require audio or 3D interaction to access content.

## Verification
Test resize, touch, keyboard, reduced motion, context loss, low-quality mode, frame timing and memory. Report measured performance on actual tested hardware only.
