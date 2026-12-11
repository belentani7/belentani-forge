export const TIERS = {
  baja: { dpr: 1, particles: 0, galaxy: 1500, post: false, bloom: 0 },
  media: { dpr: 1.25, particles: 3000, galaxy: 4000, post: true, bloom: 0.55 },
  alta: { dpr: 2, particles: 6000, galaxy: 8000, post: true, bloom: 1.0 }
};

const ORDER = ['baja', 'media', 'alta'];

export function nextTier(tier, dir) {
  const i = ORDER.indexOf(tier);
  const j = Math.min(ORDER.length - 1, Math.max(0, i + dir));
  return ORDER[j];
}

export function tierDpr(tier, integrated) {
  const cap = TIERS[tier].dpr;
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  if (tier === 'alta' && integrated) return Math.min(dpr, 1.5);
  return Math.min(dpr, cap);
}

export function detectTier() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  if (!gl) return { tier: 'baja', integrated: true, renderer: 'sin WebGL2' };
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : 'desconocido';
  const integrated = /intel|uhd|iris|hd graphics|apple m1|llvmpipe|swiftshader/i.test(renderer);
  return { tier: integrated ? 'media' : 'alta', integrated, renderer };
}

export class FrameMonitor {
  constructor({ onDowngrade, onUpgrade }) {
    this.onDowngrade = onDowngrade;
    this.onUpgrade = onUpgrade;
    this.samples = [];
    this.goodWindows = 0;
  }
  track(ms) {
    this.samples.push(ms);
    if (this.samples.length < 30) return;
    const avg = this.samples.reduce((a, b) => a + b, 0) / this.samples.length;
    this.samples = [];
    if (avg > 22) {
      this.goodWindows = 0;
      this.onDowngrade();
    } else if (avg < 12) {
      this.goodWindows += 1;
      if (this.goodWindows >= 3) {
        this.goodWindows = 0;
        this.onUpgrade();
      }
    } else {
      this.goodWindows = 0;
    }
  }
}
