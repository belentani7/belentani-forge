/**
 * Quality Tiers & Adaptive Scaling for Intel UHD 620
 * Auto-downgrades/upgrades based on frame time (target: <16.67ms for 60fps)
 */

export type TierName = 'baja' | 'media' | 'alta';

export interface TierConfig {
  dpr: number;
  particles: number;
  galaxy: number;
  post: boolean;
  bloom: number;
}

export const TIERS: Record<TierName, TierConfig> = {
  baja: { dpr: 1, particles: 0, galaxy: 1500, post: false, bloom: 0 },
  media: { dpr: 1.25, particles: 3000, galaxy: 4000, post: true, bloom: 0.55 },
  alta: { dpr: 2, particles: 6000, galaxy: 8000, post: true, bloom: 1.0 }
};

const ORDER: TierName[] = ['baja', 'media', 'alta'];

export function nextTier(tier: TierName, dir: -1 | 1): TierName {
  const i = ORDER.indexOf(tier);
  if (i === -1) return tier;
  const j = Math.min(ORDER.length - 1, Math.max(0, i + dir));
  return ORDER[j] ?? tier;
}

export function tierDpr(tier: TierName, integrated: boolean): number {
  const cap = TIERS[tier].dpr;
  const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  if (tier === 'alta' && integrated) return Math.min(dpr, 1.5);
  return Math.min(dpr, cap);
}

export interface DetectedTier {
  tier: TierName;
  integrated: boolean;
  renderer: string;
}

export function detectTier(): DetectedTier {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2');
  if (!gl) return { tier: 'baja', integrated: true, renderer: 'sin WebGL2' };
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : 'desconocido';
  const integrated = /intel|uhd|iris|hd graphics|apple m1|llvmpipe|swiftshader/i.test(renderer);
  return { tier: integrated ? 'media' : 'alta', integrated, renderer };
}

export interface FrameMonitorCallbacks {
  onDowngrade: () => void;
  onUpgrade: () => void;
}

export class FrameMonitor {
  private onDowngrade: () => void;
  private onUpgrade: () => void;
  private samples: number[] = [];
  private goodWindows = 0;

  constructor(callbacks: FrameMonitorCallbacks) {
    this.onDowngrade = callbacks.onDowngrade;
    this.onUpgrade = callbacks.onUpgrade;
  }

  track(frameMs: number): void {
    this.samples.push(frameMs);
    if (this.samples.length < 30) return;

    const avg = this.samples.reduce((a, b) => a + b, 0) / this.samples.length;
    this.samples = [];

    if (avg > 22) { // >22ms = <45fps, downgrade
      this.goodWindows = 0;
      this.onDowngrade();
    } else if (avg < 12) { // <12ms = >83fps, upgrade
      this.goodWindows += 1;
      if (this.goodWindows >= 3) {
        this.goodWindows = 0;
        this.onUpgrade();
      }
    } else {
      this.goodWindows = 0;
    }
  }

  reset(): void {
    this.samples = [];
    this.goodWindows = 0;
  }
}