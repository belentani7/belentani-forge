import gsap from 'gsap';

export function introMotion({ camera, knot, panel }, reduced) {
  if (reduced) {
    camera.position.set(0, 1.4, 7.2);
    camera.lookAt(0, 0, 0);
    return null;
  }
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo(camera.position, { z: 13, y: 3.4 }, { z: 7.2, y: 1.4, duration: 2.4 }, 0);
  tl.fromTo(knot.rotation, { y: -1.2 }, { y: 0.6, duration: 2.4 }, 0);
  tl.from(panel, { y: 28, autoAlpha: 0, duration: 0.9 }, 0.45);
  return tl;
}

export function idleCameraDrift(camera, t) {
  camera.position.x = Math.sin(t * 0.18) * 0.35;
  camera.lookAt(0, 0.1, 0);
}
