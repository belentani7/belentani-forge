/**
 * Post-processing pipeline — EffectComposer with adaptive quality
 * Only enabled on 'media' and 'alta' tiers. Disabled on 'baja' for UHD 620.
 */

import { EffectComposer, RenderPass, EffectPass, BloomEffect, ChromaticAberrationEffect, NoiseEffect, VignetteEffect } from 'postprocessing';
import * as THREE from 'three';

export interface PostConfig {
  enabled: boolean;
  bloomIntensity: number;
  chromaticAberration: number;
}

export interface ChromaticAberrationConfig {
  offset: number;
  radialModulation: boolean;
  modulationOffset: number;
}

export interface PostProcessing {
  composer: EffectComposer;
  setChromatic: (amount: number) => void;
  resize: (w: number, h: number) => void;
  dispose: () => void;
}

export function createPostProcessing(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  config: PostConfig
): PostProcessing | null {
  if (!config.enabled) return null;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloom = new BloomEffect({
    mipmapBlur: true,
    intensity: config.bloomIntensity,
    luminanceThreshold: 0.18,
    luminanceSmoothing: 0.35,
    radius: 0.72
  });

  const chromatic = new ChromaticAberrationEffect({
    offset: new THREE.Vector2(0.0006, 0.0006),
    radialModulation: true,
    modulationOffset: 0.45
  });

  const noise = new NoiseEffect({ premultiply: true });
  noise.blendMode.opacity.value = 0.045;

  const vignette = new VignetteEffect({ offset: 0.22, darkness: 0.62 });

  composer.addPass(new EffectPass(camera, bloom, chromatic, noise, vignette));

  return {
    composer,
    setChromatic(amount: number) {
      const v = 0.0006 + Math.min(1, Math.max(0, amount)) * 0.0038;
      chromatic.offset.set(v, v);
    },
    resize(w: number, h: number) {
      composer.setSize(w, h);
    },
    dispose() {
      composer.dispose();
    }
  };
}