import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

export async function mountParticles(count) {
  if (!count) return null;
  await loadSlim(tsParticles);
  const container = await tsParticles.load({
    id: 'tsparticles',
    options: {
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: false,
      particles: {
        number: { value: count },
        color: { value: ['#e879f9', '#22d3ee', '#facc15'] },
        links: { enable: false },
        move: { enable: true, speed: 0.55, random: true, outModes: { default: 'out' } },
        opacity: { value: { min: 0.25, max: 0.85 } },
        size: { value: { min: 1, max: 2.4 } }
      }
    }
  });
  return container ?? null;
}
