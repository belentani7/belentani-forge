import { EffectComposer, RenderPass, EffectPass, BloomEffect, ChromaticAberrationEffect, NoiseEffect, VignetteEffect } from 'postprocessing';
import * as THREE from 'three';

export function createPost(renderer, scene, camera, tierCfg) {
  if (!tierCfg.post) return null;
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));

  const bloom = new BloomEffect({
    mipmapBlur: true,
    intensity: tierCfg.bloom,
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
    setChromatic(amount) {
      const v = 0.0006 + Math.min(1, Math.max(0, amount)) * 0.0038;
      chromatic.offset.set(v, v);
    },
    resize(w, h) { composer.setSize(w, h); },
    dispose() { composer.dispose(); }
  };
}
