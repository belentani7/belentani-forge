/**
 * @belentani/hypergl — Production WebGL Engine
 * Optimized for Intel UHD 620: InstancedMesh + ShaderMaterial, adaptive quality tiers.
 * Zero CDN dependencies. All logic self-contained.
 */

export {
  createGalaxyScene,
  GalaxyScene,
  GalaxyConfig,
  GalaxyUniforms
} from './hypergl/galaxy';

export {
  createPostProcessing,
  PostProcessing,
  PostConfig,
  ChromaticAberrationConfig
} from './hypergl/post';

export {
  TIERS,
  TierName,
  TierConfig,
  detectTier,
  tierDpr,
  nextTier,
  FrameMonitor,
  FrameMonitorCallbacks
} from './hypergl/tiers';

export {
  mountParticles,
  ParticlesInstance,
  ParticlesConfig
} from './hypergl/particles';

export {
  createLiquidPointer,
  LiquidPointer,
  LiquidConfig
} from './hypergl/liquid';

export {
  introMotion,
  idleCameraDrift,
  MotionConfig
} from './hypergl/motion';

// React integration
export { HyperglCanvas } from './react/HyperglCanvas';
export type { HyperglCanvasProps } from './react/HyperglCanvas';

// Shaders (raw strings for custom usage)
export const shaders = {
  galaxyVertex: await import('./hypergl/shaders/galaxy.vert?raw'),
  galaxyFragment: await import('./hypergl/shaders/galaxy.frag?raw'),
  liquidVertex: await import('./hypergl/shaders/liquid.vert?raw'),
  liquidFragment: await import('./hypergl/shaders/liquid.frag?raw'),
} as const;