const rawFiles = import.meta.glob(
  [
    '../../lygia/generative/{snoise,gnoise,fbm,random,srandom}.glsl',
    '../../lygia/math/{mod289,permute,taylorInvSqrt,grad4,cubic,quintic}.glsl'
  ],
  { query: '?raw', import: 'default', eager: true }
);

function normalizePath(path) {
  const parts = [];
  for (const seg of path.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      if (parts.length && parts[parts.length - 1] !== '..') parts.pop();
      else parts.push('..');
    } else {
      parts.push(seg);
    }
  }
  return parts.join('/');
}

function expand(key, visited) {
  if (visited.has(key)) return '';
  visited.add(key);
  const src = rawFiles[key];
  if (typeof src !== 'string') throw new Error(`LYGIA no encontrado: ${key}`);
  const dir = key.split('/').slice(0, -1).join('/');
  return src.replace(/^#include\s+"([^"]+)"\s*$/gm, (_m, inc) => expand(normalizePath(`${dir}/${inc}`), visited));
}

function chunk(entry) {
  return expand(`../../lygia/${entry}`, new Set());
}

export const LYGIA_NOISE = [chunk('generative/snoise.glsl'), chunk('generative/gnoise.glsl'), chunk('generative/fbm.glsl')].join('\n');

export function createLiquidPointer(target, uniforms, intensity = 1) {
  let velocity = 0;
  let lastX = null;
  let lastY = null;
  const onMove = (event) => {
    const rect = target.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    if (lastX !== null) {
      const dx = nx - lastX;
      const dy = ny - lastY;
      velocity = Math.min(1, Math.hypot(dx, dy) * 2.2);
    }
    lastX = nx;
    lastY = ny;
    uniforms.uPointer.value.set(nx, ny);
  };
  target.addEventListener('pointermove', onMove, { passive: true });
  return {
    tick(dt) {
      velocity *= Math.exp(-6 * Math.max(0, dt));
      const targetDistort = (0.12 + velocity * 1.35) * intensity;
      uniforms.uDistort.value += (targetDistort - uniforms.uDistort.value) * Math.min(1, dt * 8);
      uniforms.uVelocity.value = velocity * intensity;
    },
    dispose() {
      target.removeEventListener('pointermove', onMove);
    }
  };
}
