/**
 * @belentani/hypergl — Production WebGL Engine
 * Optimized for Intel UHD 620: InstancedMesh + ShaderMaterial, adaptive quality tiers.
 * Zero CDN dependencies. All logic self-contained.
 */

export {
  createGalaxyScene,
  type GalaxyScene,
  type GalaxyConfig,
  type GalaxyUniforms,
  createPostProcessing,
  type PostProcessing,
  type PostConfig,
  type ChromaticAberrationConfig,
  TIERS,
  type TierName,
  type TierConfig,
  detectTier,
  tierDpr,
  nextTier,
  FrameMonitor,
  type FrameMonitorCallbacks,
  mountParticles,
  type ParticlesInstance,
  type ParticlesConfig,
  createLiquidPointer,
  type LiquidPointer,
  type LiquidConfig,
  introMotion,
  idleCameraDrift,
  type MotionConfig
} from './hypergl';

// React integration
export { HyperglCanvas } from './react/HyperglCanvas';
export type { HyperglCanvasProps } from './react/HyperglCanvas';

// Shaders (raw strings for custom usage) - defined as string constants
export const shaders = {
  galaxyVertex: '',
  galaxyFragment: '',
  liquidVertex: '',
  liquidFragment: '',
} as const;