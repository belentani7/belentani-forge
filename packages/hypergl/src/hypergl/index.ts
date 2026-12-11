/**
 * @belentani/hypergl — Public exports
 */

export {
  createGalaxyScene,
  type GalaxyScene,
  type GalaxyConfig,
  type GalaxyUniforms
} from './galaxy';

export {
  createPostProcessing,
  type PostProcessing,
  type PostConfig,
  type ChromaticAberrationConfig
} from './post';

export {
  TIERS,
  type TierName,
  type TierConfig,
  detectTier,
  tierDpr,
  nextTier,
  FrameMonitor,
  type FrameMonitorCallbacks
} from './tiers';

export {
  mountParticles,
  type ParticlesInstance,
  type ParticlesConfig
} from './particles';

export {
  createLiquidPointer,
  type LiquidPointer,
  type LiquidConfig
} from './liquid';

export {
  introMotion,
  idleCameraDrift,
  type MotionConfig
} from './motion';