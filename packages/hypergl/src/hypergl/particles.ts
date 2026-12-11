/**
 * tsparticles integration — Optional particle layer
 * Graceful degradation if tsparticles fails to load (common on restricted environments)
 */

import type { Engine as EngineType } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';
import type { Container } from '@tsparticles/engine';

export interface ParticlesConfig {
  count: number;
}

export interface ParticlesInstance {
  destroy: () => void;
  refresh: () => Promise<void>;
}

export async function mountParticles(count: number): Promise<ParticlesInstance | null> {
  if (count <= 0) return null;

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { Engine } = await import('@tsparticles/engine') as any;
    const engine = new Engine();
    await loadSlim(engine);

    const container = await engine.addContainer('particles', {
      canvas: { className: 'tsparticles-canvas', style: { position: 'absolute', inset: '0', zIndex: 10, pointerEvents: 'none' } },
      options: {
        background: { color: 'transparent' },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
            onClick: { enable: true, mode: 'push' },
            resize: true
          },
          modes: {
            repulse: { distance: 100, duration: 0.4 },
            push: { quantity: 4 }
          }
        },
        particles: {
          number: { value: count, density: { enable: true, area: 800 } },
          color: { value: ['#00f0ff', '#e879f9', '#22d3ee', '#ffd700'] },
          shape: { type: 'circle' },
          opacity: { value: { min: 0.1, max: 0.6 }, animation: { enable: true, speed: 0.3, minimumValue: 0.1 } },
          size: { value: { min: 1, max: 3 }, animation: { enable: true, speed: 2, minimumValue: 0.5 } },
          move: { enable: true, speed: 0.5, direction: 'none', random: true, straight: false, outModes: { default: 'bounce' } }
        },
        detectRetina: true
      }
    });

    // Mount canvas to document
    const canvas = container.canvas?.element;
    if (canvas) {
      document.body.appendChild(canvas);
    }

    return {
      destroy() {
        container.destroy();
        if (canvas?.parentNode) canvas.parentNode.removeChild(canvas);
      },
      async refresh() {
        await container.refresh();
      }
    };
  } catch (err) {
    console.warn('[hypergl] tsparticles failed to load, continuing without particles:', err);
    return null;
  }
}