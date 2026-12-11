/**
 * Camera motion & intro animations
 * Respects prefers-reduced-motion
 */

import * as THREE from 'three';
import { gsap } from 'gsap';

export interface MotionConfig {
  reduced: boolean;
}

export function introMotion({
  camera,
  knot,
  panel,
  reduced
}: {
  camera: THREE.PerspectiveCamera;
  knot: THREE.Mesh;
  panel: HTMLElement;
  reduced: boolean;
}): void {
  if (reduced) {
    gsap.set(panel, { opacity: 1, y: 0 });
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.fromTo(camera.position,
    { z: 25, y: 5 },
    { z: 11, y: 3.2, duration: 1.8 }
  )
  .fromTo(knot.rotation,
    { y: -Math.PI, x: -0.5 },
    { y: 0, x: 0, duration: 1.5 }, '-=1.2'
  )
  .fromTo(panel,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8 }, '-=0.6'
  );
}

export function idleCameraDrift(camera: THREE.PerspectiveCamera, elapsed: number): void {
  // Subtle orbital drift
  const radius = 11;
  const height = 3.2;
  const speed = 0.03;
  camera.position.x = Math.sin(elapsed * speed) * radius * 0.08;
  camera.position.z = Math.cos(elapsed * speed) * radius * 1.02;
  camera.position.y = height + Math.sin(elapsed * speed * 0.7) * 0.15;
  camera.lookAt(0, 0, 0);
}